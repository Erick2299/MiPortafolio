/* ==========================================================================
   Portafolio de Erick Leandro Pérez Lucero
   1 Tema · 2 Navegación por secciones (Siguiente / Atrás / Teclado) · 3 Año
   ========================================================================== */
(() => {
  'use strict';

  const root = document.documentElement;

  /* 1. TEMA FUTURISTA (NEGRO OBSIDIANA / ESMERALDA PROFUNDO) ---------------- */
  const STORAGE_KEY = 'theme';
  const toggle = document.getElementById('theme-toggle');
  const metaTheme = document.querySelector('meta[name="theme-color"]');

  const saveTheme = (value) => {
    try {
      localStorage.setItem(STORAGE_KEY, value);
    } catch (error) {}
  };

  const currentTheme = () => root.dataset.theme || 'dark';

  const syncThemeUI = () => {
    const isEmerald = currentTheme() === 'light';
    if (toggle) {
      toggle.textContent = isEmerald ? 'Negro profundo' : 'Verde esmeralda';
    }
    if (metaTheme) {
      metaTheme.setAttribute('content', isEmerald ? '#061A11' : '#030705');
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
  syncThemeUI();

  /* 2. NAVEGACIÓN POR SECCIONES (SLIDES CON SIGUIENTE Y ATRÁS) ------------- */
  const slides = [...document.querySelectorAll('.slide')];
  const navLinks = [...document.querySelectorAll('.nav a[data-goto]')];
  const dots = [...document.querySelectorAll('.pager__dot[data-goto]')];
  const btnPrev = document.getElementById('btn-prev');
  const btnNext = document.getElementById('btn-next');
  const counter = document.getElementById('pager-counter');

  const sectionNames = ['Inicio', 'Proyectos', 'Sobre mí', 'Contacto'];
  let activeIndex = 0;

  const goToSlide = (index, updateHash = true) => {
    if (index < 0 || index >= slides.length) return;
    activeIndex = index;

    slides.forEach((slide, i) => {
      const isCurrent = i === activeIndex;
      slide.classList.toggle('is-active', isCurrent);
      if (isCurrent) {
        slide.removeAttribute('hidden');
      } else {
        slide.setAttribute('hidden', '');
      }
    });

    navLinks.forEach((link) => {
      const target = Number(link.dataset.goto);
      if (target === activeIndex) {
        link.setAttribute('aria-current', 'true');
      } else {
        link.removeAttribute('aria-current');
      }
    });

    dots.forEach((dot) => {
      const target = Number(dot.dataset.goto);
      const isCurrent = target === activeIndex;
      dot.classList.toggle('is-active', isCurrent);
      dot.setAttribute('aria-selected', isCurrent ? 'true' : 'false');
    });

    if (btnPrev) {
      btnPrev.disabled = activeIndex === 0;
    }

    if (btnNext) {
      btnNext.disabled = activeIndex === slides.length - 1;
      const nextLabel = btnNext.querySelector('.pager__label');
      if (nextLabel) {
        nextLabel.textContent =
          activeIndex < slides.length - 1
            ? `Siguiente: ${sectionNames[activeIndex + 1]}`
            : 'Fin';
      }
    }

    if (counter) {
      const num = String(activeIndex + 1).padStart(2, '0');
      const total = String(slides.length).padStart(2, '0');
      counter.textContent = `${num} / ${total} · ${sectionNames[activeIndex]}`;
    }

    if (updateHash && slides[activeIndex].id) {
      history.replaceState(null, '', `#${slides[activeIndex].id}`);
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Clic en botones de navegación, cabecera, dots y enlaces con data-goto
  document.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-goto]');
    if (!trigger) return;
    event.preventDefault();
    const targetIndex = Number(trigger.dataset.goto);
    if (!Number.isNaN(targetIndex)) {
      goToSlide(targetIndex);
    }
  });

  if (btnPrev) {
    btnPrev.addEventListener('click', () => goToSlide(activeIndex - 1));
  }

  if (btnNext) {
    btnNext.addEventListener('click', () => goToSlide(activeIndex + 1));
  }

  // Navegación con flechas del teclado (Izquierda / Derecha)
  document.addEventListener('keydown', (event) => {
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

    if (event.key === 'ArrowRight') {
      goToSlide(activeIndex + 1);
    } else if (event.key === 'ArrowLeft') {
      goToSlide(activeIndex - 1);
    }
  });

  // Cargar sección inicial si la URL trae un #hash (ej. #proyectos)
  const initialHash = window.location.hash.slice(1);
  const hashIndex = slides.findIndex((s) => s.id === initialHash);
  goToSlide(hashIndex >= 0 ? hashIndex : 0, false);

  /* 3. AÑO DEL PIE --------------------------------------------------------- */
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
