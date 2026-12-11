// Collage de fotos con profundidad (respaldo para navegadores sin animation-timeline).
// Se carga con <script defer>: corre cuando la página ya terminó de armarse.
(function () {
  'use strict';

  // Collage con profundidad (decisión de Franco, inspirada en Lightship).
  // Lo normal lo hace el CSS con `animation-timeline: view()` (ver base.css): no corre JS en cada scroll.
  // Esto es solo el respaldo para navegadores que todavía no lo tienen (Firefox, Safari viejos):
  // mueve cada [data-profundidad] con `translate` (sin tocar el layout), como mucho ±40px.
  // Solo en pantallas ≥768px y sin prefers-reduced-motion. En celular las fotos quedan quietas.
  const MAX_PX = 40 / 0.12; // velocidad 0.12 → ±40px en todo el recorrido por la pantalla
  const soportaCss = CSS.supports?.('animation-timeline: view()');
  const elementos = [...document.querySelectorAll('[data-profundidad]')];
  if (!soportaCss && elementos.length) {
    const activo = matchMedia('(min-width: 768px) and (prefers-reduced-motion: no-preference)');
    const desplazado = new WeakMap();
    const velocidades = elementos.map((el) => parseFloat(getComputedStyle(el).getPropertyValue('--v')) || 0);
    let pedido = 0;
    const dibujar = () => {
      pedido = 0;
      const alto = innerHeight;
      // Primero se lee todo, después se escribe todo (sin forzar layout entre medio).
      const lecturas = elementos.map((el, i) => {
        const r = el.getBoundingClientRect();
        const top = r.top - (desplazado.get(el) ?? 0);
        const p = Math.min(1, Math.max(0, (alto - top) / (alto + r.height)));
        return velocidades[i] * MAX_PX * (1 - 2 * p);
      });
      elementos.forEach((el, i) => {
        desplazado.set(el, lecturas[i]);
        el.style.translate = `0 ${lecturas[i].toFixed(1)}px`;
      });
    };
    const pedir = () => {
      if (!pedido) pedido = requestAnimationFrame(dibujar);
    };
    const encender = () => {
      if (activo.matches) {
        addEventListener('scroll', pedir, { passive: true });
        addEventListener('resize', pedir, { passive: true });
        pedir();
      } else {
        removeEventListener('scroll', pedir);
        removeEventListener('resize', pedir);
        elementos.forEach((el) => {
          el.style.translate = '';
          desplazado.delete(el);
        });
      }
    };
    activo.addEventListener('change', encender);
    encender();
  }
})();
