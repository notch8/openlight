/*
 * loop.workflow.js
 *
 * ILLUSTRATIVE PSEUDOCODE. This file shows the control flow of the improvement
 * loop: the seven phases (seed, generate, review-pause, measure, refine,
 * confirm-on-held-out, scale), the round loop, and the held-out branch that
 * decides whether to scale or run another round.
 *
 * The orchestration API used here (loadConfig, runSkill, runAgent, pauseForHuman,
 * and the rest) is Claude-Code-internal: in practice these phases are driven by
 * invoking the skills and agents described in run-loop.md from within Claude Code,
 * not by a function library. This is NOT a runnable standalone Node script. Do not
 * `node loop.workflow.js` and expect it to execute; read it as a diagram of the
 * loop's logic, and run the loop by following run-loop.md.
 *
 * Artifact shapes referenced below are defined by the repo schemas:
 *   - run manifest:      ../schemas/run-manifest.schema.json
 *   - review feedback:   ../schemas/review-feedback.schema.json
 *   - metadata record:   ../schemas/metadata-record.schema.json
 *   - application profile: ../schemas/application-profile.schema.json
 * The full narrative is in run-loop.md and ../docs/the-improvement-loop.md.
 */

// --- Phase 1: Seed ------------------------------------------------------------
// Inventory the collection, build the institution's application profile, and
// split the works into a tuning sample plus a disjoint held-out sample that is
// reserved now and never tuned against.
function seed(config) {
  const inventory = runSkill("describe-collection", { source: config.collection });

  // The application profile is the institution's canonical declaration. The
  // harness config references review_threshold and vocabulary priority from it
  // rather than redefining them. See ../schemas/application-profile.schema.json.
  const profile = runSkill("build-application-profile", { inventory, config });
  runSkill("tune-house-style", { profile, examples: profile.description_style.examples_path });

  // Two disjoint id lists. held_out is set aside here and used only in phase 6.
  const { tuningSample, heldOutSample } = splitDisjoint(inventory.items, {
    tuningSize: config.sample.size,
    heldOutSize: config.held_out.size,
  });

  return { profile, tuningSample, heldOutSample, promptVersions: profile.initial_prompt_versions };
}

// --- Phase 2: Generate --------------------------------------------------------
// First-pass record per work, then critic, then DETERMINISTIC authority
// resolution. Authority resolution is a lookup, never an LLM call.
function generate(sample, profile, promptVersions, models, { heldOut = false } = {}) {
  const manifest = openRunManifest({
    dataset: { sample_id: sample.id, item_count: sample.items.length, item_ids: sample.itemIds, held_out: heldOut },
    models,                  // { orchestration, generation, refinement, local_only } per the manifest schema
    prompt_versions: promptVersions,
  });

  const records = [];
  for (const work of sample.items) {
    const routed = runSkill("classify-and-route", { work, profile });
    if (routed.modality === "audiovisual") {
      // Local transcription via the transcribe-video skill; audio stays on the machine.
      work.derivatives = runSkill("preprocess-derivatives", { work });
    }

    // Generation: the field-generator agent driven by the system prompt at
    // ../prompts/system/metadata-generation.v1.md. The cost-effective generation
    // model does the volume; the frontier model orchestrates the run.
    let record = runAgent("field-generator", {
      work,
      profile,
      schema: routed.schema,
      promptVersions,
      model: models.generation,
    });

    record = runAgent("metadata-critic", { record });             // flag internal inconsistencies
    record = runSkill("resolve-authorities", { record });         // DETERMINISTIC: id.loc.gov, Getty, FAST, VIAF, Homosaurus
    records.push(record);
  }

  runAgent("consistency-auditor", { records });                   // coherence across the collection
  return { records, manifest };
}

// --- Phase 3: Review-pause (HUMAN) -------------------------------------------
// The loop blocks here. The cataloguer adjudicates each field, keyed by
// value_id. Verdicts never reference an array position.
function reviewPause(records, profile, { heldOut = false } = {}) {
  const triage = runSkill("review-triage", { records, profile });

  // pauseForHuman blocks until the cataloguer completes the review. They mark
  // each value accepted, edited, or rejected by value_id, capture corrections,
  // and add any missing array value. A required array field passes only when
  // every value is accepted and none is missing; a record passes only when every
  // required field is accepted with no edit.
  const reviewFeedback = pauseForHuman("cataloguer-review", {
    triage,
    keyBy: "value_id",            // never a positional index such as subjects[0]
    heldOut,
  });

  // reviewFeedback conforms to ../schemas/review-feedback.schema.json
  return reviewFeedback;
}

// --- Phase 4: Measure ---------------------------------------------------------
// Per-record pass rate (the gate), per-field rates (the diagnosis), failure
// clusters, and the confidence-calibration check.
function measure(reviewFeedback, profile, manifest) {
  const report = runSkill("compute-pass-rate", {
    reviewFeedback,
    threshold: profile.review_threshold.per_record_pass_rate,
  });

  manifest.outcome = {
    per_record_pass_rate: report.perRecordPassRate,
    per_field_pass_rates: report.perFieldPassRates,
    threshold: profile.review_threshold.per_record_pass_rate,
    cleared: report.perRecordPassRate >= profile.review_threshold.per_record_pass_rate,
    calibration_note: report.calibrationNote,   // are misses concentrated in low/medium-confidence fields
    failure_clusters: report.failureClusters,   // by field, prompt, agent, modality, confidence band
  };
  finalizeRunManifest(manifest);
  return report;
}

// --- Phase 5: Refine (changeset needs HUMAN approval) ------------------------
// The frontier model proposes prompt/skill/agent changes, each classified
// generalized (contribute upstream) or domain (stays in overrides/).
function refine(report, promptVersions, models) {
  const changeset = runSkill("refine-prompts", {
    failureClusters: report.failureClusters,
    calibrationNote: report.calibrationNote,
    model: models.refinement,
  });

  // Each change carries a rationale, an expected pass-rate effect, and a
  // classification: generalized, domain, or mixed (split into both). The human
  // approves before anything is applied; this routing decision is not automatic.
  const approved = pauseForHuman("approve-changeset", { changeset });

  // Applying bumps prompt and skill versions so later runs stay reproducible.
  return applyChangeset(approved, promptVersions);
}

// --- The round loop -----------------------------------------------------------
// Refine on the tuning sample; confirm on the untouched held-out sample; scale
// only when held-out clears the threshold with margin.
function runImprovementLoop(config) {
  const models = config.models;                 // orchestration / generation / refinement / local_only
  const { profile, tuningSample, heldOutSample, promptVersions: seedVersions } = seed(config);
  let promptVersions = seedVersions;

  for (let round = 1; round <= config.loop.max_rounds; round++) {
    // Phases 2 to 5 on the TUNING sample.
    const gen = generate(tuningSample, profile, promptVersions, models);
    const tuningFeedback = reviewPause(gen.records, profile);
    const tuningReport = measure(tuningFeedback, profile, gen.manifest);
    promptVersions = refine(tuningReport, promptVersions, models);

    // --- Phase 6: Confirm-on-held-out (HUMAN) --------------------------------
    // Run the refined system against the reserved held-out sample. Confirming on
    // data the prompts were not tuned against keeps the gain real at scale.
    const heldOutGen = generate(heldOutSample, profile, promptVersions, models, { heldOut: true });
    const heldOutFeedback = reviewPause(heldOutGen.records, profile, { heldOut: true });
    const heldOutReport = measure(heldOutFeedback, profile, heldOutGen.manifest);

    if (clearsWithMargin(heldOutReport, profile, config.loop.confirm_margin)) {
      return scale(config, profile, promptVersions, models);      // go: phase 7
    }
    // Otherwise refresh the tuning sample and run another round. The held-out
    // sample stays untouched, so the next round still tunes on the tuning sample.
    refreshTuningSample(tuningSample, heldOutSample);
  }

  // Repeated rounds stalled below the threshold. Revisit the profile, the
  // required-field list, or the collection's fit rather than iterating further.
  return { scaled: false, reason: "held_out_threshold_not_cleared" };
}

// --- Phase 7: Scale -----------------------------------------------------------
// Run the full dataset with the cost-effective model, then export. Because the
// held-out sample cleared the threshold, policy permits sampled review here.
function scale(config, profile, promptVersions, models) {
  const fullRun = generate(config.fullDataset, profile, promptVersions, models);

  const sampledReview = reviewPause(takeSample(fullRun.records, config.scale.review_sample_size), profile);
  measure(sampledReview, profile, fullRun.manifest);

  // Export in the repository's native format (Bulkrax/CSV for Hyku and Samvera,
  // SAF/CSV for DSpace, MODS/RDF for Islandora and Fedora, EAD/API for
  // ArchivesSpace), carrying collection context and the disclosure note through.
  const exported = runSkill("export-for-repository", {
    records: fullRun.records,
    target: config.export.target,
  });

  return { scaled: true, exported };
}
