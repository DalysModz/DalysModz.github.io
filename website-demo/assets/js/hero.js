/* Starts the hero picture downloading as early as possible (loaded in <head>, after config.js).
   Phones get heroImageMobile if it's set. main.js shows the same picture. Nothing to edit here. */
(function () {
  var S = window.SITE || {};
  var phone = window.matchMedia && window.matchMedia("(max-width: 699px)").matches;
  var src = (phone && S.heroImageMobile) || S.heroImage;
  if (!src || S.heroVideo) return;
  S._heroSrc = src;
  var l = document.createElement("link");
  l.rel = "preload"; l.as = "image"; l.href = src;
  document.head.appendChild(l);
})();
