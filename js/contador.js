// Contador hasta 55 (nosotros).
// Se carga con <script defer>: corre cuando la página ya terminó de armarse.
(function () {
  'use strict';

  // Contador animado: los [data-contador] cuentan de 0 a su número al entrar en pantalla, una sola vez.
  // Sin JS o con prefers-reduced-motion se ve el número final directamente.
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
    const observador = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) {
          if (!e.isIntersecting) continue;
          observador.unobserve(e.target);
          const el = e.target;
          const final = Number(el.dataset.contador);
          const duracion = 1400;
          const inicio = performance.now();
          const paso = (ahora) => {
            const t = Math.min((ahora - inicio) / duracion, 1);
            const suave = 1 - Math.pow(1 - t, 3);
            el.textContent = String(Math.round(final * suave));
            if (t < 1) requestAnimationFrame(paso);
          };
          requestAnimationFrame(paso);
        }
      },
      { threshold: 0.6 },
    );
    document.querySelectorAll('[data-contador]').forEach((el) => observador.observe(el));
  }
})();
