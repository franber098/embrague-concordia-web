// Catálogo de productos: buscador, filtro por marca y URL con ?marca=.
// Se carga con <script defer>: corre cuando la página ya terminó de armarse.
(function () {
  'use strict';

  // Catálogo de /productos: filtra por marca, categoría y búsqueda, y guarda el estado en la URL
  // (?marca=luk&cat=kits&q=hilux) para poder compartir un filtro. Solo una marca abierta a la vez.
  // En celular maneja el panel lateral de marcas (Escape cierra, el foco vuelve al botón).
  const normalizar = (t) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
  const raiz = document.querySelector('.catalogo');
  if (raiz) {
    const tarjetas = [...raiz.querySelectorAll('[data-producto]')];
    const input = raiz.querySelector('#q');
    const estado = raiz.querySelector('[data-estado]');
    const vacio = raiz.querySelector('[data-vacio]');
    const panel = raiz.querySelector('[data-panel]');
    const fondo = raiz.querySelector('.panel-fondo');
    const abrir = raiz.querySelector('[data-abrir-panel]');
    const botonesMarca = [...raiz.querySelectorAll('[data-marca]')];
    const marcasValidas = new Set(botonesMarca.map((b) => b.dataset.marca).filter(Boolean));
    const url = new URL(location.href);
    let marca = marcasValidas.has(url.searchParams.get('marca') ?? '') ? url.searchParams.get('marca') : '';
    let cat = marca ? (url.searchParams.get('cat') ?? '') : '';
    input.value = url.searchParams.get('q') ?? '';
    const guardarUrl = () => {
      const u = new URL(location.href);
      u.search = '';
      if (marca) u.searchParams.set('marca', marca);
      if (marca && cat) u.searchParams.set('cat', cat);
      if (input.value.trim()) u.searchParams.set('q', input.value.trim());
      history.replaceState(null, '', u);
    };
    const pintar = () => {
      // Estado de los botones: solo la marca elegida queda desplegada.
      for (const b of botonesMarca) {
        const m = b.dataset.marca ?? '';
        if (!m) {
          b.setAttribute('aria-pressed', String(marca === ''));
          continue;
        }
        const abierta = m === marca;
        b.setAttribute('aria-expanded', String(abierta));
        const cats = document.getElementById(`cats-${m}`);
        if (cats) {
          cats.hidden = !abierta;
          cats
            .querySelectorAll('[data-cat]')
            .forEach((c) => c.setAttribute('aria-pressed', String(abierta && (c.dataset.cat ?? '') === cat)));
        }
      }
      // Filtro de tarjetas.
      const palabras = normalizar(input.value).split(/\s+/).filter(Boolean);
      let visibles = 0;
      for (const t of tarjetas) {
        const ok =
          (!marca || t.dataset.m === marca) &&
          (!cat || t.dataset.c === cat) &&
          palabras.every((p) => (t.dataset.t ?? '').includes(p));
        t.hidden = !ok;
        if (ok) visibles++;
      }
      vacio.hidden = visibles > 0;
      estado.textContent = visibles === 1 ? '1 producto' : `${visibles} productos`;
      guardarUrl();
    };
    raiz.addEventListener('click', (e) => {
      const b = e.target.closest('button[data-marca], button[data-cat]');
      if (!b) return;
      if (b.dataset.marca !== undefined) {
        const m = b.dataset.marca;
        // Tocar la marca abierta la cierra (vuelve a "Ver todo").
        marca = m === marca ? '' : m;
        cat = '';
      } else {
        cat = b.dataset.cat ?? '';
      }
      pintar();
    });
    raiz.querySelector('[data-buscador]').addEventListener('submit', (e) => {
      e.preventDefault();
      pintar();
    });
    input.addEventListener('input', pintar);
    // ---------- panel lateral (celular) ----------
    const escritorio = matchMedia('(min-width: 1024px)');
    const cerrarPanel = (devolverFoco = true) => {
      if (!panel.classList.contains('abierto')) return;
      panel.classList.remove('abierto');
      fondo.hidden = true;
      abrir.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
      if (devolverFoco) abrir.focus();
    };
    abrir.addEventListener('click', () => {
      panel.classList.add('abierto');
      fondo.hidden = false;
      abrir.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
      panel.querySelector('[data-cerrar-panel]')?.focus();
    });
    raiz.querySelectorAll('[data-cerrar-panel]').forEach((el) => el.addEventListener('click', () => cerrarPanel()));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') cerrarPanel();
      // Mantener el foco dentro del panel abierto.
      if (e.key === 'Tab' && panel.classList.contains('abierto')) {
        const focos = [...panel.querySelectorAll('button:not([hidden]), [href]')].filter(
          (el) => el.offsetParent !== null,
        );
        const [primero, ultimo] = [focos[0], focos[focos.length - 1]];
        if (e.shiftKey && document.activeElement === primero) {
          e.preventDefault();
          ultimo.focus();
        } else if (!e.shiftKey && document.activeElement === ultimo) {
          e.preventDefault();
          primero.focus();
        }
      }
    });
    escritorio.addEventListener('change', () => cerrarPanel(false));
    pintar();
  }
})();
