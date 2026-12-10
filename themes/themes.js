// Picks one look for the site at random on every page load. Cosmetic only:
// it adds a stylesheet and nothing else.
//
// To add a theme: make a folder next to this file holding a theme.css (and any
// assets it uses, referenced relative to that file), then add the folder name
// to THEMES. Shared fonts live in themes/fonts/.
//
// To look at one theme on purpose, add ?theme=<folder> to the address.
//
// This is a classic script loaded in <head>, not a module, and it uses
// document.write on purpose: a parser-inserted stylesheet blocks the first
// paint, so the page never flashes unstyled before the theme arrives.
(function () {
  var THEMES = [
    "silent-night",
    "gingerbread",
    "wrapping-paper",
    "ice-floe",
    "tannenbaum",
  ];

  var requested = new URLSearchParams(window.location.search).get("theme");
  var name =
    THEMES.indexOf(requested) !== -1
      ? requested
      : THEMES[Math.floor(Math.random() * THEMES.length)];

  document.documentElement.setAttribute("data-theme", name);
  // Relative, like every other path here: the site is served from a sub-path.
  document.write('<link rel="stylesheet" href="./themes/' + name + '/theme.css">');
})();
