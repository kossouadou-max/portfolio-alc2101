// Changement de thème en rideau : la nouvelle couleur descend du haut de
// l'écran jusqu'en bas. Même mécanique que revealTheme() d'ivosphere-stock
// (js/core/motion.js : View Transition + clip-path sur
// ::view-transition-new(root)), mais en rideau au lieu d'un cercle.
//
// La bascule reste celle de Material : on retarde seulement le clic sur
// l'étiquette, puis on coche nous-mêmes le bouton radio. Material applique
// alors le thème et le mémorise comme d'habitude.
(function () {
  "use strict";

  var DURATION = 600; // ms
  var EASING = "cubic-bezier(0.65, 0, 0.35, 1)"; // ease.inOut d'ivosphere-stock
  var CLOSED = "inset(0 0 100% 0)";
  var OPEN = "inset(0 0 0 0)";
  var busy = false;

  function reduceMotion() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  // Attend que Material ait appliqué le thème demandé sur <body>
  function waitForScheme(scheme) {
    return new Promise(function (resolve) {
      if (document.body.getAttribute("data-md-color-scheme") === scheme) return resolve();
      var observer = new MutationObserver(function () {
        if (document.body.getAttribute("data-md-color-scheme") === scheme) done();
      });
      var timer = setTimeout(done, 300);
      function done() {
        observer.disconnect();
        clearTimeout(timer);
        resolve();
      }
      observer.observe(document.body, { attributes: true, attributeFilter: ["data-md-color-scheme"] });
    });
  }

  // Couleur de fond du thème visé, lue dans les variables de Material
  function backgroundOf(scheme) {
    var probe = document.createElement("div");
    probe.setAttribute("data-md-color-scheme", scheme);
    probe.hidden = true;
    document.body.appendChild(probe);
    var color = getComputedStyle(probe).getPropertyValue("--md-default-bg-color").trim();
    probe.remove();
    return color || (scheme === "slate" ? "#1e2129" : "#ffffff");
  }

  function applyTheme(input) {
    input.click(); // Material écoute « change » sur ses boutons radio
    return waitForScheme(input.getAttribute("data-md-color-scheme"));
  }

  // Navigateurs récents : View Transition
  function curtainWithViewTransition(input) {
    var root = document.documentElement;
    root.classList.add("theme-curtain");
    var transition = document.startViewTransition(function () {
      return applyTheme(input);
    });
    transition.ready
      .then(function () {
        root.animate(
          { clipPath: [CLOSED, OPEN] },
          { duration: DURATION, easing: EASING, pseudoElement: "::view-transition-new(root)" }
        );
      })
      .catch(function () {}); // transition annulée : le thème est déjà appliqué
    return transition.finished.catch(function () {}).then(function () {
      root.classList.remove("theme-curtain");
    });
  }

  // Repli : un calque de la nouvelle couleur descend, puis s'efface
  function curtainWithOverlay(input) {
    var veil = document.createElement("div");
    veil.className = "theme-curtain-veil";
    veil.style.background = backgroundOf(input.getAttribute("data-md-color-scheme"));
    document.body.appendChild(veil);

    var down = veil.animate({ clipPath: [CLOSED, OPEN] }, { duration: DURATION, easing: EASING, fill: "forwards" });
    return down.finished
      .then(function () {
        return applyTheme(input);
      })
      .then(function () {
        return veil.animate({ opacity: [1, 0] }, { duration: 200, easing: "ease-out", fill: "forwards" }).finished;
      })
      .then(function () {
        veil.remove();
      }, function () {
        veil.remove();
      });
  }

  // Écoute en phase de capture, avant que l'étiquette ne coche le bouton radio
  document.addEventListener(
    "click",
    function (event) {
      var label = event.target.closest('[data-md-component="palette"] label[for]');
      if (!label) return;
      var input = document.getElementById(label.htmlFor);
      if (!input || input.checked) return;

      if (reduceMotion() || typeof Element.prototype.animate !== "function") return; // bascule normale

      event.preventDefault();
      if (busy) return;
      busy = true;

      var run = document.startViewTransition ? curtainWithViewTransition : curtainWithOverlay;
      run(input).then(
        function () { busy = false; },
        function () { busy = false; }
      );
    },
    true
  );
})();
