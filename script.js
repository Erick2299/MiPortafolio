/* ==========================================================================
   Portafolio de Erick Leandro Pérez Lucero
   1 Tema claro/oscuro · 2 Enlace activo · 3 Año
   ========================================================================== */
(() => {
  'use strict';

  const root = document.documentElement;

  /* 1. TEMA CLARO / OSCURO -------------------------------------------------
     - Por defecto se respeta prefers-color-scheme (lo gestiona el CSS).
     - Al pulsar el botón se fuerza un tema con data-theme y se guarda en
       localStorage. El <script> del <head> lo aplica antes de pintar. */
  const STORAGE_KEY = 'theme';
  const toggle = document.getElementById('theme-toggle');
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');

  // localStorage puede fallar (modo privado, permisos): siempre con try/catch
  const saveTheme = (value) => {
    try {
      localStorage.setItem(STORAGE_KEY, value);
    } catch (error) {
      /* Sin almacenamiento: el tema solo dura esta visita */
    }
  };

  const currentTheme = () =>
    root.dataset.theme || (prefersDark.matches ? 'dark' : 'light');

  // Actualiza el texto del botón y el color de la barra del navegador
  const syncThemeUI = () => {
    if (toggle) {
      toggle.textContent = currentTheme() === 'dark' ? 'Modo claro' : 'Modo oscuro';
    }
    if (metaTheme) {
      metaTheme.setAttribute(
        'content',
        getComputedStyle(root).getPropertyValue('--bg').trim()
      );
    }
  };

  if (toggle) {
    toggle.addEventListener('click', () => {
      const next = currentTheme() === 'dark' ? 'light' : 'dark';
      root.dataset.theme = next;
      saveTheme(next);
      syncThemeUI();
    });
  }

  // Si el sistema cambia de tema y la persona no ha elegido uno, se actualiza el botón
  prefersDark.addEventListener('change', syncThemeUI);
  syncThemeUI();

  /* 2. ENLACE ACTIVO SEGÚN LA SECCIÓN VISIBLE ------------------------------
     Se observa una franja fina a mitad de pantalla: la sección que la cruza
     es la "actual". Si es el hero, ningún enlace queda marcado. */
  const navLinks = document.querySelectorAll('.nav a[href^="#"]');
  const linkById = new Map(
    [...navLinks].map((link) => [link.getAttribute('href').slice(1), link])
  );

  const setCurrent = (id) => {
    navLinks.forEach((link) => link.removeAttribute('aria-current'));
    const active = linkById.get(id);
    if (active) active.setAttribute('aria-current', 'true');
  };

  if ('IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setCurrent(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    document.querySelectorAll('main > section[id]').forEach((section) => {
      sectionObserver.observe(section);
    });
  }

  /* 3. AÑO DEL PIE --------------------------------------------------------- */
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
