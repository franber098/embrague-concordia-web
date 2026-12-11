// Títulos que aparecen palabra por palabra.
// Se carga con <script defer>: corre cuando la página ya terminó de armarse.
(function () {
  'use strict';

  // Títulos que aparecen palabra por palabra (decisión de Franco, inspirada en Farm Minerals).
  // Aplica a los h2 de las secciones y al título del hero (h1 con [data-palabras]).
  // - Una sola vez, al entrar en pantalla.
  // - Accesibilidad y SEO: el título completo queda como texto normal en un span para lectores
  //   de pantalla; las palabras animadas van en un span aria-hidden.
  // - Sin JS o con prefers-reduced-motion no se toca nada: el título se ve normal.
  const reducir = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const PASO_MS = 75; // diferencia entre una palabra y la siguiente
  function partir(titulo) {
    // Solo títulos de texto plano (si tienen etiquetas adentro, se dejan como están).
    if (titulo.children.length > 0) return false;
    const texto = (titulo.textContent ?? '').replace(/\s+/g, ' ').trim();
    if (!texto) return false;
    const lector = document.createElement('span');
    lector.className = 'solo-lectores';
    lector.textContent = texto;
    const visible = document.createElement('span');
    visible.setAttribute('aria-hidden', 'true');
    texto.split(' ').forEach((palabra, i) => {
      if (i > 0) visible.append(' ');
      const span = document.createElement('span');
      span.className = 'palabra';
      span.style.setProperty('--i', String(i));
      span.textContent = palabra;
      visible.append(span);
    });
    titulo.replaceChildren(lector, visible);
    titulo.classList.add('palabras');
    return true;
  }
  const titulos = document.querySelectorAll('main h2, main h1[data-palabras]');
  if (!reducir && 'IntersectionObserver' in window) {
    const observador = new IntersectionObserver(
      (entradas) => {
        for (const entrada of entradas) {
          if (!entrada.isIntersecting) continue;
          entrada.target.classList.add('palabras--visible');
          observador.unobserve(entrada.target);
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.2 },
    );
    titulos.forEach((t) => {
      if (partir(t)) observador.observe(t);
    });
  }
  document.documentElement.style.setProperty('--paso-palabra', `${PASO_MS}ms`);
  document.documentElement.classList.add('titulos-listos');
})();
