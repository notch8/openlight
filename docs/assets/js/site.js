// The docs are written so every link works when a file is read on GitHub.
// On the website, only the docs/ folder is published, so a link that climbs out of it
// (to schemas/, skills/, prompts/, CONTRIBUTING.md and so on) is pointed at the repository.
(function () {
  var root = document.documentElement;
  var repo = root.getAttribute("data-repo");
  var branch = root.getAttribute("data-branch") || "main";
  if (!repo) return;

  document.querySelectorAll('a[href^="../"]').forEach(function (a) {
    var target = a.getAttribute("href").replace(/^(\.\.\/)+/, "");
    var path = target.split("#")[0];
    var isFolder = path === "" || /\/$/.test(path) || !/\.[A-Za-z0-9]+$/.test(path);
    a.setAttribute("href", repo + "/" + (isFolder ? "tree" : "blob") + "/" + branch + "/" + target);
  });
})();
