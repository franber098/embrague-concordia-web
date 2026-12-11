// Carruseles de fotos: movimiento continuo, flechas, arrastre y pausa.
// Se carga con <script defer>: corre cuando la página ya terminó de armarse.
(function () {
  'use strict';

  // Movimiento de los carruseles [data-carrusel] (ver Carrusel.astro).
  const sinMovimiento = matchMedia('(prefers-reduced-motion: reduce)');
  document.querySelectorAll('[data-carrusel]').forEach((raiz) => {
    const pista = raiz.querySelector('.carrusel__pista');
    const items = [...raiz.querySelectorAll('.carrusel__item')];
    const mitad = items.length / 2;
    const direccion = Number(raiz.dataset.direccion ?? 1);
    const velocidad = Number(raiz.dataset.velocidad ?? 58);
    // Largo de una vuelta: desde la primera foto hasta su copia.
    let vuelta = 0;
    const medir = () => {
      vuelta = items[mitad].offsetLeft - items[0].offsetLeft;
    };
    medir();
    new ResizeObserver(medir).observe(pista);
    let pos = direccion < 0 ? vuelta : 0;
    pista.scrollLeft = pos;
    let enPantalla = false;
    let mouseEncima = false;
    let conFoco = false;
    let tocando = false;
    let pausaHasta = 0;
    const pausado = () =>
      sinMovimiento.matches || !enPantalla || mouseEncima || conFoco || tocando || performance.now() < pausaHasta;
    new IntersectionObserver(([e]) => (enPantalla = e.isIntersecting)).observe(raiz);
    raiz.addEventListener('mouseenter', () => (mouseEncima = true));
    raiz.addEventListener('mouseleave', () => (mouseEncima = false));
    raiz.addEventListener('focusin', () => (conFoco = true));
    raiz.addEventListener('focusout', () => (conFoco = raiz.matches(':focus-within')));
    // Mantener la posición dentro de una vuelta (para que nunca "se acabe").
    const envolver = () => {
      if (vuelta <= 0) return;
      if (pista.scrollLeft >= vuelta) pista.scrollLeft -= vuelta;
      else if (pista.scrollLeft <= 0 && direccion < 0) pista.scrollLeft += vuelta;
    };
    // Movimiento automático.
    let anterior = performance.now();
    const paso = (ahora) => {
      const dt = Math.min(ahora - anterior, 64) / 1000;
      anterior = ahora;
      if (!pausado() && vuelta > 0) {
        pos += direccion * velocidad * dt;
        if (pos >= vuelta) pos -= vuelta;
        if (pos < 0) pos += vuelta;
        pista.scrollLeft = pos;
      } else {
        pos = pista.scrollLeft; // si el usuario movió a mano, seguir desde ahí
      }
      requestAnimationFrame(paso);
    };
    requestAnimationFrame(paso);
    pista.addEventListener(
      'scroll',
      () => {
        if (pausado()) envolver();
      },
      { passive: true },
    );
    // Tocar (dedo): pausa mientras toca y unos segundos después.
    pista.addEventListener('touchstart', () => (tocando = true), { passive: true });
    pista.addEventListener('touchend', () => {
      tocando = false;
      pausaHasta = performance.now() + 4000;
    });
    // Arrastre con el mouse.
    let arrastre = null;
    pista.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      arrastre = { x: e.clientX, scroll: pista.scrollLeft, movio: false };
    });
    window.addEventListener('pointermove', (e) => {
      if (!arrastre) return;
      const dx = e.clientX - arrastre.x;
      if (Math.abs(dx) > 5) {
        arrastre.movio = true;
        raiz.dataset.arrastrando = '';
      }
      pista.scrollLeft = arrastre.scroll - dx;
      envolver();
    });
    window.addEventListener('pointerup', () => {
      if (!arrastre) return;
      const movio = arrastre.movio;
      arrastre = null;
      pausaHasta = performance.now() + 1500;
      // El click que sigue al arrastre no tiene que abrir la foto.
      if (movio) setTimeout(() => delete raiz.dataset.arrastrando, 0);
    });
    // Flechas.
    raiz.querySelectorAll('[data-mover]').forEach((b) =>
      b.addEventListener('click', () => {
        const sentido = Number(b.dataset.mover);
        if (sentido < 0 && pista.scrollLeft < pista.clientWidth) pista.scrollLeft += vuelta;
        pausaHasta = performance.now() + 2500;
        pista.scrollBy({
          left: sentido * pista.clientWidth * 0.75,
          behavior: sinMovimiento.matches ? 'auto' : 'smooth',
        });
      }),
    );
    // Teclado sobre la pista: flechas izquierda y derecha.
    pista.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      e.preventDefault();
      raiz.querySelector(`[data-mover="${e.key === 'ArrowLeft' ? -1 : 1}"]`)?.click();
    });
  });
})();
