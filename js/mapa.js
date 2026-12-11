// Mapa de Google: se carga recién cuando está por entrar en pantalla.
// Se carga con <script defer>: corre cuando la página ya terminó de armarse.
(function () {
  'use strict';

  // Carga el mapa cuando falta poco para verlo.
  document.querySelectorAll('iframe[data-mapa]').forEach((mapa) => {
    const cargar = () => {
      if (!mapa.src) mapa.src = mapa.dataset.mapa;
    };
    if (!('IntersectionObserver' in window)) return cargar();
    const obs = new IntersectionObserver(
      (entradas) => {
        if (entradas.some((e) => e.isIntersecting)) {
          cargar();
          obs.disconnect();
        }
      },
      { rootMargin: '600px 0px' },
    );
    obs.observe(mapa);
  });
})();
