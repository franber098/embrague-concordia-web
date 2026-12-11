// Disco de embrague que acompaña el scroll (solo inicio, escritorio).
// Se carga con <script defer>: corre cuando la página ya terminó de armarse.
(function () {
  'use strict';

  const disco = document.querySelector('[data-disco-viajero]');
  const origen = document.querySelector('.hero__disco');
  const titulo = document.querySelector('.marcas__subtitulo');
  const footer = document.querySelector('.footer');
  const activo = matchMedia('(min-width: 1024px) and (prefers-reduced-motion: no-preference)');
  const BASE = 80; // px reales del elemento: siempre se achica con scale (nunca se agranda y se ve nítido)
  const HERO = 56; // tamaño del disco del hero y del lugar en marcas
  const GRANDE = 80; // tamaño máximo del segundo tramo y del lugar en el footer
  const PX_POR_VUELTA = 700;
  const LINEA = 0.55; // altura de la pantalla por la que viaja (0 = arriba, 1 = abajo)
  const CAMBIO = 120; // px de scroll para meterse en marcas
  const QUIETO = 220; // px de scroll que queda quieto en marcas
  const SALIDA = 240; // px de scroll para volver al carril
  const LLEGADA = 320; // px de scroll para apoyarse en el footer
  const html = document.documentElement;
  const m = {
    sx: 0,
    sy: 0, // disco del hero
    carril: 0,
    t1: HERO,
    t2: GRANDE, // carril lateral y tamaños en cada tramo
    rx: 0,
    ry: 0, // lugar en marcas
    fx: 0,
    fy: 0,
    ft: GRANDE, // lugar en el footer
    footerTop: 0,
    linea: 0,
    fin: 0,
  };
  let pedido = 0;
  const suave = (t) => t * t * (3 - 2 * t);
  const entre = (a, b, t) => a + (b - a) * t;
  const limitar = (t) => Math.min(1, Math.max(0, t));
  const doc = (r) => r.top + scrollY;
  function medir() {
    if (!disco || !origen || !titulo || !footer) return;
    const ancho = html.clientWidth;
    const o = origen.getBoundingClientRect();
    const t = titulo.getBoundingClientRect();
    const cont = titulo.closest('.contenedor');
    const borde = cont.getBoundingClientRect().right - (parseFloat(getComputedStyle(cont).paddingRight) || 0);
    // Margen libre a la derecha del contenido: ahí va el carril.
    const libre = ancho - borde;
    const grilla = footer.querySelector('.footer__grilla');
    const g = grilla.getBoundingClientRect();
    const gBorde = g.right - (parseFloat(getComputedStyle(grilla).paddingRight) || 0);
    const ultimos = [...grilla.querySelectorAll(':scope > :last-child li')];
    const textoFin = Math.max(
      ...ultimos.map((li) => doc(li.getBoundingClientRect()) + li.getBoundingClientRect().height),
    );
    const ft = GRANDE;
    m.sx = o.left + o.width / 2;
    m.sy = doc(o) + o.height / 2;
    m.carril = ancho - libre / 2;
    m.t1 = Math.max(28, Math.min(HERO, libre - 8));
    m.t2 = Math.max(28, Math.min(GRANDE, libre - 10));
    m.rx = borde - HERO / 2;
    m.ry = doc(t) + t.height / 2;
    // Footer: pegado al borde derecho del contenido, debajo del último texto de la columna de la derecha
    // (con aire) y nunca por encima del final de la grilla.
    m.ft = ft;
    m.fx = gBorde - ft / 2;
    m.fy = Math.max(doc(g) + g.height - ft / 2, textoFin + 16 + ft / 2);
    m.footerTop = doc(footer.getBoundingClientRect());
    m.linea = innerHeight * LINEA;
    m.fin = html.scrollHeight - innerHeight;
  }
  function dibujar() {
    pedido = 0;
    if (!disco) return;
    const y = scrollY;
    const a = Math.max(1, m.sy - m.linea); // el disco del hero llega a la línea
    const b = Math.max(a + 1, m.ry - m.linea); // llega a marcas
    const c = b + QUIETO; // sale de marcas
    const d = c + SALIDA; // ya está en el carril otra vez
    const e = Math.max(d + 1, Math.min(m.fy - m.linea, m.fin)); // se apoya en el footer
    const f = Math.max(d, e - LLEGADA); // empieza a acomodarse en el footer
    let x, top, tam;
    if (y <= a) {
      // 1) sale del hero: sube con la página y se corre en diagonal al carril
      const p = suave(limitar(y / a));
      x = entre(m.sx, m.carril, p);
      top = m.sy - y;
      tam = entre(HERO, m.t1, p);
    } else if (y < b) {
      // 2) baja por el carril; al final se mete en marcas, junto al título
      const q = suave(limitar((y - (b - CAMBIO)) / CAMBIO));
      x = entre(m.carril, m.rx, q);
      top = m.linea;
      tam = entre(m.t1, HERO, q);
    } else if (y < c) {
      // 3) quieto en la franja roja de marcas
      x = m.rx;
      top = m.ry - y;
      tam = HERO;
    } else if (y < d) {
      // 4) sale de marcas y vuelve al carril, agrandándose
      const p = suave(limitar((y - c) / SALIDA));
      x = entre(m.rx, m.carril, p);
      top = entre(m.ry - y, m.linea, p);
      tam = entre(HERO, m.t2, p);
    } else if (y < f) {
      // 5) baja por el carril, más grande
      x = m.carril;
      top = m.linea;
      tam = m.t2;
    } else if (y < e) {
      // 6) se apoya en el footer en dos pasos: primero baja por el carril hasta quedar DEBAJO de los textos
      //    de la última columna, y recién ahí se corre hacia adentro. Así nunca pasa por encima de las fotos
      //    de "Dónde estamos" ni de los textos del footer.
      const p = limitar((y - f) / (e - f));
      top = entre(m.linea, m.fy - y, suave(limitar(p / 0.6)));
      const u = suave(limitar((p - 0.6) / 0.4));
      x = entre(m.carril, m.fx, u);
      tam = entre(m.t2, m.ft, u);
    } else {
      // 7) apoyado en el footer: quieto
      x = m.fx;
      top = m.fy - y;
      tam = m.ft;
    }
    // Gira solo mientras viaja: quieto en marcas y en el footer.
    const recorrido = Math.min(y, b) + Math.max(0, Math.min(y, e) - c);
    const giro = (recorrido / PX_POR_VUELTA) * 360;
    disco.style.transform = `translate3d(${(x - BASE / 2).toFixed(1)}px, ${(top - BASE / 2).toFixed(1)}px, 0) rotate(${giro.toFixed(1)}deg) scale(${(tam / BASE).toFixed(3)})`;
  }
  const pedir = () => {
    if (!pedido) pedido = requestAnimationFrame(dibujar);
  };
  const remedir = () => {
    if (!activo.matches) return;
    medir();
    pedir();
  };
  let observador;
  function encender() {
    if (activo.matches) {
      html.classList.add('disco-viaja');
      medir();
      dibujar();
      addEventListener('scroll', pedir, { passive: true });
      addEventListener('resize', remedir, { passive: true });
      observador ?? (observador = new ResizeObserver(remedir));
      observador.observe(document.body);
    } else {
      html.classList.remove('disco-viaja');
      removeEventListener('scroll', pedir);
      removeEventListener('resize', remedir);
      observador?.disconnect();
    }
  }
  if (disco && origen && titulo && footer) {
    activo.addEventListener('change', encender);
    encender();
    document.fonts?.ready.then(remedir);
  }
})();
