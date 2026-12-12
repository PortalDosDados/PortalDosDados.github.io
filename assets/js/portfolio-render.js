/*
  assets/js/portfolio-render.js
  Renderização dinâmica e segura (DOM API) da vitrine de projetos e depoimentos
  a partir da fonte única data/content.js (window.PORTFOLIO.pt).
*/

(function renderPortfolioContent() {
  const METRIC_TONE_CLASSES = {
    tertiary: 'text-tertiary',
    primary: 'text-primary',
    secondary: 'text-secondary',
    neutral: 'text-on-surface',
  };

  function createEl(tag, className, textContent) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (textContent !== undefined && textContent !== null) {
      el.textContent = textContent;
    }
    return el;
  }

  function buildProjectCard(project) {
    const card = createEl(
      'article',
      'card-studio overflow-hidden flex flex-col justify-between group project-card'
    );
    card.setAttribute('data-category', project.category);

    // Barra técnica superior
    const topBar = createEl(
      'div',
      'bg-surface-container-high/80 px-5 py-3 flex flex-wrap items-center justify-between gap-2 border-b border-outline-variant/40'
    );
    const refBox = createEl('div', 'flex items-center gap-2 font-label-caps text-[11px] text-primary');
    refBox.appendChild(createEl('span', 'material-symbols-outlined text-[15px]', 'verified'));
    refBox.appendChild(createEl('span', '', `REF // ${project.ref || project.id.toUpperCase()}`));
    topBar.appendChild(refBox);

    if (project.highlight || project.context) {
      const badge = createEl(
        'span',
        'font-label-caps text-[10px] px-2.5 py-0.5 rounded-full bg-surface-container-lowest text-tertiary border border-tertiary/30 font-semibold',
        project.highlight || project.context
      );
      topBar.appendChild(badge);
    }
    card.appendChild(topBar);

    // Preview opcional (exibido automaticamente se project.image for informado)
    if (project.image) {
      const mediaWrap = createEl('div', 'relative aspect-video bg-surface-container-lowest border-b border-outline-variant/30 overflow-hidden');
      const img = createEl('img', 'w-full h-full object-cover');
      img.src = project.image;
      img.alt = `Preview do projeto ${project.title}`;
      img.loading = 'lazy';
      mediaWrap.appendChild(img);
      card.appendChild(mediaWrap);
    }

    // Corpo do card
    const body = createEl('div', 'p-6 flex-1 flex flex-col gap-4');

    const titleWrap = createEl('div');
    if (project.context) {
      titleWrap.appendChild(
        createEl('span', 'font-label-caps text-[10px] text-outline uppercase tracking-wider block mb-1', project.context)
      );
    }
    titleWrap.appendChild(
      createEl('h3', 'text-lg md:text-xl text-on-surface font-bold leading-snug group-hover:text-primary transition-colors', project.title)
    );
    if (project.coauthors) {
      titleWrap.appendChild(
        createEl('span', 'font-code-md text-[11px] text-primary/90 font-medium mt-1 inline-block', project.coauthors)
      );
    }
    body.appendChild(titleWrap);

    // Problema e Solução
    const narrative = createEl('div', 'space-y-2.5 text-sm');

    const problemBox = createEl('div', 'p-3 rounded-lg bg-surface-container-lowest/75 border-l-2 border-secondary-container');
    problemBox.appendChild(
      createEl('span', 'font-label-caps text-[10px] text-secondary block uppercase tracking-wider mb-0.5', 'Desafio')
    );
    problemBox.appendChild(createEl('p', 'text-on-surface-variant leading-relaxed text-[13px]', project.problem));
    narrative.appendChild(problemBox);

    const solutionBox = createEl('div', 'p-3 rounded-lg bg-surface-container-lowest/75 border-l-2 border-primary-container');
    solutionBox.appendChild(
      createEl('span', 'font-label-caps text-[10px] text-primary block uppercase tracking-wider mb-0.5', 'Solução Aplicada')
    );
    solutionBox.appendChild(createEl('p', 'text-on-surface-variant leading-relaxed text-[13px]', project.solution));
    narrative.appendChild(solutionBox);

    body.appendChild(narrative);

    // Métricas verificadas
    if (Array.isArray(project.metrics) && project.metrics.length > 0) {
      const metricsWrap = createEl('div', 'mt-auto pt-1');
      metricsWrap.appendChild(
        createEl('span', 'font-label-caps text-[10px] text-outline uppercase tracking-wider block mb-2', 'Resultados & Entregas //')
      );
      const metricsGrid = createEl('div', 'grid grid-cols-3 gap-2');
      project.metrics.forEach((metric) => {
        const cell = createEl('div', 'p-2.5 rounded-lg bg-surface-container-high/70 border border-outline-variant/40 text-center');
        const toneClass = METRIC_TONE_CLASSES[metric.tone] || 'text-on-surface';
        cell.appendChild(createEl('div', `font-metric-display text-sm sm:text-base font-bold ${toneClass}`, metric.value));
        cell.appendChild(createEl('div', 'font-label-caps text-[9px] text-on-surface-variant uppercase mt-0.5 leading-tight', metric.label));
        metricsGrid.appendChild(cell);
      });
      metricsWrap.appendChild(metricsGrid);
      body.appendChild(metricsWrap);
    }

    // Rodapé do Card: Tecnologias + Links
    const cardFooter = createEl('div', 'pt-3 border-t border-outline-variant/30 flex flex-wrap items-center justify-between gap-3');
    const techList = createEl('div', 'flex flex-wrap gap-1.5');
    (project.tech || []).slice(0, 5).forEach((techName) => {
      techList.appendChild(
        createEl('span', 'px-2 py-0.5 rounded bg-surface-container-lowest border border-outline-variant/40 font-label-caps text-[10px] text-on-surface-variant', techName)
      );
    });
    cardFooter.appendChild(techList);

    if (Array.isArray(project.links) && project.links.length > 0) {
      const linksWrap = createEl('div', 'flex flex-wrap items-center gap-2');
      project.links.forEach((item) => {
        const anchor = createEl(
          'a',
          'inline-flex items-center gap-1 px-3 py-1.5 rounded-md bg-primary-container/15 border border-primary/40 text-primary hover:bg-primary-container hover:text-on-primary font-code-md text-[11px] font-semibold transition-colors'
        );
        anchor.href = item.url;
        anchor.target = '_blank';
        anchor.rel = 'noopener noreferrer';
        anchor.appendChild(createEl('span', '', item.label));
        anchor.appendChild(createEl('span', 'material-symbols-outlined text-[14px]', 'open_in_new'));
        linksWrap.appendChild(anchor);
      });
      cardFooter.appendChild(linksWrap);
    }

    body.appendChild(cardFooter);
    card.appendChild(body);
    return card;
  }

  function buildTestimonialCard(item) {
    const card = createEl('blockquote', 'card-studio p-6 flex flex-col justify-between gap-4');
    const quoteText = createEl('p', 'text-sm text-on-surface-variant leading-relaxed', `“${item.quote}”`);
    card.appendChild(quoteText);

    const footer = createEl('footer', 'pt-3 border-t border-outline-variant/30 flex items-center gap-3');
    if (item.avatar) {
      const avatar = createEl('img', 'w-10 h-10 rounded-full object-cover border border-outline-variant/50');
      avatar.src = item.avatar;
      avatar.alt = `Foto de ${item.author}`;
      avatar.loading = 'lazy';
      footer.appendChild(avatar);
    }
    const meta = createEl('div');
    meta.appendChild(createEl('div', 'text-sm font-bold text-on-surface', item.author));
    const roleCompany = [item.role, item.company].filter(Boolean).join(' · ');
    if (roleCompany) {
      meta.appendChild(createEl('div', 'font-label-caps text-[10px] text-primary uppercase', roleCompany));
    }
    footer.appendChild(meta);
    card.appendChild(footer);
    return card;
  }

  document.addEventListener('DOMContentLoaded', () => {
    const pt = window.PORTFOLIO && window.PORTFOLIO.pt;
    if (!pt) return;

    const projectsGrid = document.getElementById('projectsGrid');
    if (projectsGrid && Array.isArray(pt.projects)) {
      projectsGrid.innerHTML = '';
      const fragment = document.createDocumentFragment();
      pt.projects.forEach((project) => {
        fragment.appendChild(buildProjectCard(project));
      });
      projectsGrid.appendChild(fragment);
    }

    const testimonialsSection = document.getElementById('testimonialsSection');
    const testimonialsGrid = document.getElementById('testimonialsGrid');
    if (testimonialsSection && testimonialsGrid && Array.isArray(pt.testimonials) && pt.testimonials.length > 0) {
      testimonialsGrid.innerHTML = '';
      const fragment = document.createDocumentFragment();
      pt.testimonials.forEach((item) => {
        fragment.appendChild(buildTestimonialCard(item));
      });
      testimonialsGrid.appendChild(fragment);
      testimonialsSection.classList.remove('hidden');
    }
  });
})();
