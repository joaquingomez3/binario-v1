/* ==========================================================================
   Interacciones del sitio
   - Animación de aparición al hacer scroll
   - Nav: fondo al bajar + menú móvil + link activo por sección
   - Brillo que sigue al mouse en las tarjetas
   - Filtro de proyectos por categoría
   - Contador animado de estadísticas
   - Acordeón de preguntas frecuentes
   - Formulario: precarga de proyecto y envío sin recargar
   ========================================================================== */

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- 1. Aparición al hacer scroll ---------------------------------- */
function initReveal() {
  const items = document.querySelectorAll('[data-reveal]');
  if (!items.length) return;

  if (reduceMotion || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
  );

  items.forEach((el) => io.observe(el));
}

/* ---------- 2. Navegación -------------------------------------------------- */
function initNav() {
  const nav = document.querySelector('[data-nav]');
  const toggle = document.querySelector('[data-nav-toggle]');
  const panel = document.querySelector('[data-nav-panel]');

  if (nav) {
    const onScroll = () => nav.classList.toggle('is-stuck', window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  if (toggle && panel) {
    const close = () => {
      panel.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    };
    toggle.addEventListener('click', () => {
      const open = panel.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    });
    panel.querySelectorAll('a').forEach((a) => a.addEventListener('click', close));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') close();
    });
  }

  // Marca la sección visible en el menú (solo en la home)
  const sections = document.querySelectorAll('main section[id]');
  const links = document.querySelectorAll('[data-navlink]');
  if (sections.length && links.length && 'IntersectionObserver' in window) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          links.forEach((l) =>
            l.classList.toggle('is-active', l.dataset.navlink === entry.target.id)
          );
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach((s) => spy.observe(s));
  }
}

/* ---------- 3. Brillo que sigue al mouse ---------------------------------- */
function initSpotlight() {
  if (reduceMotion || window.matchMedia('(hover: none)').matches) return;
  document.querySelectorAll('.card--spot').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
  });
}

/* ---------- 4. Filtro de proyectos ---------------------------------------- */
function initFiltro() {
  const botones = document.querySelectorAll('[data-filtro]');
  const cards = document.querySelectorAll('[data-categoria]');
  if (!botones.length) return;

  botones.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.filtro;
      botones.forEach((b) => {
        b.classList.toggle('is-active', b === btn);
        b.setAttribute('aria-pressed', String(b === btn));
      });
      cards.forEach((card) => {
        const visible = cat === 'Todos' || card.dataset.categoria === cat;
        card.classList.toggle('is-hidden', !visible);
      });
    });
  });
}

/* ---------- 5. Contador animado ------------------------------------------- */
function initContadores() {
  const nums = document.querySelectorAll('[data-count]');
  if (!nums.length || reduceMotion || !('IntersectionObserver' in window)) return;

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        io.unobserve(el);
        const texto = el.dataset.count || el.textContent || '';
        const match = texto.match(/[\d.,]+/);
        if (!match) return;
        const limpio = match[0].replace(/\./g, '').replace(',', '.');
        const final = parseFloat(limpio);
        if (Number.isNaN(final)) return;
        const decimales = (limpio.split('.')[1] || '').length;
        const inicio = performance.now();
        const dur = 1400;
        const paso = (t) => {
          const p = Math.min((t - inicio) / dur, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          const val = (final * eased).toFixed(decimales).replace('.', ',');
          el.textContent = texto.replace(match[0], val);
          if (p < 1) requestAnimationFrame(paso);
          else el.textContent = texto;
        };
        requestAnimationFrame(paso);
      });
    },
    { threshold: 0.5 }
  );
  nums.forEach((n) => io.observe(n));
}

/* ---------- 6. Preguntas frecuentes --------------------------------------- */
function initFaq() {
  document.querySelectorAll('[data-faq]').forEach((item) => {
    const btn = item.querySelector('[data-faq-btn]');
    const body = item.querySelector('[data-faq-body]');
    if (!btn || !body) return;
    btn.addEventListener('click', () => {
      const abierto = item.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(abierto));
      body.style.maxHeight = abierto ? `${body.scrollHeight}px` : '';
    });
  });
}

/* ---------- 7. Formulario de contacto -------------------------------------- */
function initFormulario() {
  const form = document.querySelector('[data-form]');
  if (!form) return;

  // Si llegaste desde "Lo quiero" o "Pedir presupuesto", deja todo precargado
  const params = new URLSearchParams(window.location.search);
  const plan = params.get('plan');
  const elegido = params.get('sistema') || params.get('proyecto') || (plan ? `plan-${plan}` : null);
  const select = form.querySelector('[name="sistema"]');

  if (elegido && select) {
    const opcion = Array.from(select.options).find((o) => o.value === elegido);
    if (opcion) {
      select.value = elegido;
      const nombre = opcion.textContent.split('—')[0].trim();
      const mensaje = form.querySelector('[name="mensaje"]');
      if (mensaje && !mensaje.value) {
        mensaje.value = plan
          ? `Hola, me interesa el ${nombre}. Quisiera saber si es lo que necesito para mi negocio.`
          : `Hola, me interesa ${nombre}. Quisiera saber cómo se adaptaría a mi negocio.`;
      }
    }
  }

  const estado = form.querySelector('[data-form-estado]');
  const boton = form.querySelector('[data-form-submit]');
  const endpoint = form.getAttribute('action') || '';

  form.addEventListener('submit', async (e) => {
    // Sin endpoint configurado todavía: avisamos en vez de romper.
    if (!endpoint || endpoint.includes('TU-ID-DE-FORMSPREE')) {
      e.preventDefault();
      if (estado) {
        estado.textContent =
          'El formulario todavía no está conectado. Configurá tu endpoint de Formspree en src/data/site.ts (ver CONTENIDO.md).';
        estado.className = 'form__estado form__estado--error';
      }
      return;
    }

    e.preventDefault();
    const datos = new FormData(form);
    if (boton) {
      boton.disabled = true;
      boton.dataset.textoOriginal = boton.textContent;
      boton.textContent = 'Enviando…';
    }
    if (estado) {
      estado.textContent = '';
      estado.className = 'form__estado';
    }

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        body: datos,
        headers: { Accept: 'application/json' },
      });
      if (!res.ok) throw new Error('fallo');
      form.reset();
      if (estado) {
        estado.textContent = '¡Listo! Recibimos tu mensaje. Te respondemos dentro de las 24 horas.';
        estado.className = 'form__estado form__estado--ok';
      }
    } catch {
      if (estado) {
        estado.innerHTML = `No pudimos enviarlo. Escribinos directo a <a href="mailto:${form.dataset.email || ''}">${form.dataset.email || 'nuestro mail'}</a>.`;
        estado.className = 'form__estado form__estado--error';
      }
    } finally {
      if (boton) {
        boton.disabled = false;
        boton.textContent = boton.dataset.textoOriginal || 'Enviar consulta';
      }
    }
  });
}

/* ---------- Arranque ------------------------------------------------------- */
function init() {
  initReveal();
  initNav();
  initSpotlight();
  initFiltro();
  initContadores();
  initFaq();
  initFormulario();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
