// Menú del header en celular (abrir/cerrar, Escape, foco).
// Se carga con <script defer>: corre cuando la página ya terminó de armarse.
(function () {
  'use strict';

  const boton = document.querySelector('.header__abrir');
  const nav = document.getElementById('menu-principal');
  if (boton && nav) {
    const cerrar = (devolverFoco = false) => {
      boton.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('menu-abierto');
      if (devolverFoco) boton.focus();
    };
    boton.addEventListener('click', () => {
      const abierto = boton.getAttribute('aria-expanded') === 'true';
      boton.setAttribute('aria-expanded', String(!abierto));
      document.body.classList.toggle('menu-abierto', !abierto);
      if (!abierto) nav.querySelector('a')?.focus();
    });
    nav.addEventListener('click', (e) => {
      if (e.target.closest('a')) cerrar();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && boton.getAttribute('aria-expanded') === 'true') cerrar(true);
    });
    matchMedia('(min-width: 1024px)').addEventListener('change', () => cerrar());
  }
})();
