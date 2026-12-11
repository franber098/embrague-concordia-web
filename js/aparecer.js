// Fotos que aparecen suave al entrar en pantalla.
// Se carga con <script defer>: corre cuando la página ya terminó de armarse.
(function () {
  'use strict';

  // Hace aparecer suave (una sola vez) todo lo que tenga [data-aparecer] al entrar en pantalla.
  // Con prefers-reduced-motion el CSS no esconde nada, así que esto no tiene efecto visible.
  const elementos = document.querySelectorAll('[data-aparecer]');
  if ('IntersectionObserver' in window) {
    const observador = new IntersectionObserver(
      (entradas) => {
        for (const entrada of entradas) {
          if (entrada.isIntersecting) {
            entrada.target.classList.add('visible');
            observador.unobserve(entrada.target);
          }
        }
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.15 },
    );
    elementos.forEach((el) => observador.observe(el));
  } else {
    elementos.forEach((el) => el.classList.add('visible'));
  }
})();
