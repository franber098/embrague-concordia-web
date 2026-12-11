// Visor de fotos ampliadas.
// Se carga con <script defer>: corre cuando la página ya terminó de armarse.
(function () {
  'use strict';

  const dialogo = document.querySelector('.lightbox');
  if (dialogo) {
    const img = dialogo.querySelector('.lightbox__img');
    const pie = dialogo.querySelector('.lightbox__pie');
    const contador = dialogo.querySelector('.lightbox__contador');
    let lista = [];
    let indice = 0;
    let origen = null;
    const mostrar = (i) => {
      indice = (i + lista.length) % lista.length;
      const b = lista[indice];
      img.src = b.dataset.ampliar;
      img.alt = b.dataset.alt ?? '';
      pie.textContent = b.dataset.pie ?? b.dataset.alt ?? '';
      contador.textContent = lista.length > 1 ? `${indice + 1} de ${lista.length}` : '';
      dialogo.classList.toggle('lightbox--una', lista.length < 2);
    };
    document.addEventListener('click', (e) => {
      const b = e.target.closest('[data-ampliar]');
      if (!b || b.closest('.lightbox')) return;
      // Si el carrusel se estaba arrastrando, no abrir.
      if (b.closest('[data-arrastrando]')) return;
      const grupo = b.closest('[data-galeria]') ?? document;
      lista = [...grupo.querySelectorAll('[data-ampliar]')].filter((x) => x.getAttribute('tabindex') !== '-1');
      origen = b;
      const pos = lista.indexOf(b);
      mostrar(pos >= 0 ? pos : 0);
      dialogo.showModal();
    });
    dialogo.querySelector('.lightbox__cerrar').addEventListener('click', () => dialogo.close());
    dialogo.querySelector('.lightbox__ant').addEventListener('click', () => mostrar(indice - 1));
    dialogo.querySelector('.lightbox__sig').addEventListener('click', () => mostrar(indice + 1));
    dialogo.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') mostrar(indice - 1);
      if (e.key === 'ArrowRight') mostrar(indice + 1);
    });
    // Tocar el fondo oscuro cierra.
    dialogo.addEventListener('click', (e) => {
      if (e.target === dialogo) dialogo.close();
    });
    // Deslizar con el dedo pasa de foto.
    let x0 = null;
    dialogo.addEventListener('touchstart', (e) => (x0 = e.touches[0].clientX), { passive: true });
    dialogo.addEventListener('touchend', (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 50) mostrar(indice + (dx < 0 ? 1 : -1));
      x0 = null;
    });
    dialogo.addEventListener('close', () => {
      img.removeAttribute('src');
      origen?.focus();
    });
  }
})();
