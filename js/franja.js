// Franja de datos: pausa al tocar (en celular no hay hover).
// Se carga con <script defer>: corre cuando la página ya terminó de armarse.
(function () {
  'use strict';

  // Pausa al tocar (en celular no hay hover): un toque la frena, otro la suelta.
  document.querySelectorAll('[data-franja]').forEach((franja) => {
    franja.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'mouse') franja.classList.toggle('pausada');
    });
  });
})();
