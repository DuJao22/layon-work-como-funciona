// Revelação suave das seções ao rolar (respeita prefers-reduced-motion).
(function () {
  var itens = document.querySelectorAll("[data-revelar]");
  var semAnimacao = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (semAnimacao || !("IntersectionObserver" in window)) {
    itens.forEach(function (el) { el.classList.add("visivel"); });
    return;
  }
  var observador = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (entrada) {
      if (entrada.isIntersecting) {
        entrada.target.classList.add("visivel");
        observador.unobserve(entrada.target);
      }
    });
  }, { threshold: 0.12 });
  itens.forEach(function (el) { observador.observe(el); });
})();
