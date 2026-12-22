/*
  assets/js/portfolio-render.js
  Renderização dinâmica e segura (DOM API) da vitrine de projetos e depoimentos
  a partir da fonte única data/content.js (window.PORTFOLIO.pt).
*/

(function renderPortfolioContent() {
  const METRIC_TONE_CLASSES = {
    tertiary: 'text-[#059669]',
    primary: 'text-[#0891b2]',
    secondary: 'text-[#d97706]',
    neutral: 'text-slate-950',
  };

  function isSafePortfolioUrl(rawUrl) {
    if (typeof rawUrl !== 'string') return false;
    const trimmed = rawUrl.trim();
    if (!trimmed) return false;
    if (/^https:\/\//i.test(trimmed)) return true;
    // Caminho relativo local (rejeita protocolo-relativo "//" e esquemas como "javascript:")
    if (trimmed.startsWith('//')) return false;
    return !/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(trimmed);
  }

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
      'cut bg-white border-t-4 border-[#0b111e] flex flex-col justify-between group project-card transition-colors'
    );
    card.setAttribute('data-category', project.category);

    // Barra superior editorial limpa
    const topBar = createEl(
      'div',
      'px-6 pt-5 pb-3 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100'
    );
    const contextLabel = createEl(
      'span',
      'font-label-caps text-[11px] text-slate-500 uppercase tracking-wider font-semibold',
      project.context || project.ref || project.id.toUpperCase()
    );
    topBar.appendChild(contextLabel);

    if (project.highlight) {
      const badge = createEl(
        'span',
        'cut-sm bg-[#0b111e] text-[#22d3ee] px-2.5 py-0.5 font-label-caps text-[10px] font-bold uppercase tracking-wider',
        project.highlight
      );
      topBar.appendChild(badge);
    }
    card.appendChild(topBar);

    // Preview opcional (exibido automaticamente se project.image for informado)
    if (project.image && isSafePortfolioUrl(project.image)) {
      const mediaWrap = createEl('div', 'relative aspect-video bg-slate-100 border-b border-slate-200 overflow-hidden');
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
    titleWrap.appendChild(
      createEl('h3', 'text-xl text-slate-950 font-bold leading-snug group-hover:text-[#0891b2] transition-colors', project.title)
    );
    if (project.coauthors) {
      titleWrap.appendChild(
        createEl('span', 'font-code-md text-[11px] text-[#0891b2] font-medium mt-1 inline-block', project.coauthors)
      );
    }
    body.appendChild(titleWrap);

    // Problema e Solução (limpos, sem excesso de caixas)
    const narrative = createEl('div', 'space-y-3 text-sm');

    const problemBox = createEl('div', 'pl-3.5 border-l-2 border-[#d97706]');
    problemBox.appendChild(
      createEl('span', 'font-label-caps text-[10px] text-[#d97706] block uppercase tracking-wider font-bold mb-0.5', 'Desafio')
    );
    problemBox.appendChild(createEl('p', 'text-slate-600 leading-relaxed text-[13.5px]', project.problem));
    narrative.appendChild(problemBox);

    const solutionBox = createEl('div', 'pl-3.5 border-l-2 border-[#0891b2]');
    solutionBox.appendChild(
      createEl('span', 'font-label-caps text-[10px] text-[#0891b2] block uppercase tracking-wider font-bold mb-0.5', 'Solução Aplicada')
    );
    solutionBox.appendChild(createEl('p', 'text-slate-600 leading-relaxed text-[13.5px]', project.solution));
    narrative.appendChild(solutionBox);

    body.appendChild(narrative);

    // Métricas verificadas
    if (Array.isArray(project.metrics) && project.metrics.length > 0) {
      const metricsGrid = createEl('div', 'mt-auto pt-3 grid grid-cols-3 gap-2.5');
      project.metrics.forEach((metric) => {
        const cell = createEl('div', 'p-3 bg-slate-50 border border-slate-200/80 text-center');
        const toneClass = METRIC_TONE_CLASSES[metric.tone] || 'text-slate-950';
        cell.appendChild(createEl('div', `font-metric-display text-sm sm:text-base font-extrabold ${toneClass}`, metric.value));
        cell.appendChild(createEl('div', 'font-label-caps text-[9px] text-slate-500 uppercase mt-0.5 leading-tight', metric.label));
        metricsGrid.appendChild(cell);
      });
      body.appendChild(metricsGrid);
    }

    // Rodapé do Card: Tecnologias + Links
    const cardFooter = createEl('div', 'pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3');
    const techList = createEl('div', 'flex flex-wrap gap-1.5');
    (project.tech || []).slice(0, 5).forEach((techName) => {
      techList.appendChild(
        createEl('span', 'px-2 py-0.5 bg-slate-100 text-slate-700 font-label-caps text-[10px] font-medium', techName)
      );
    });
    cardFooter.appendChild(techList);

    if (Array.isArray(project.links) && project.links.length > 0) {
      const linksWrap = createEl('div', 'flex flex-wrap items-center gap-2');
      project.links.forEach((item) => {
        if (!isSafePortfolioUrl(item.url)) return;
        const anchor = createEl(
          'a',
          'inline-flex items-center gap-1.5 px-3.5 py-1.5 cut-sm border border-slate-900 text-slate-950 hover:bg-slate-950 hover:text-white font-body-sm text-xs font-bold transition-colors'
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
    const card = createEl('blockquote', 'cut bg-white p-6 flex flex-col justify-between gap-4 border-t-4 border-[#0891b2]');
    const quoteText = createEl('p', 'text-sm text-slate-700 leading-relaxed italic', `“${item.quote}”`);
    card.appendChild(quoteText);

    const footer = createEl('footer', 'pt-3 border-t border-slate-200 flex items-center gap-3');
    if (item.avatar && isSafePortfolioUrl(item.avatar)) {
      const avatar = createEl('img', 'w-10 h-10 rounded-full object-cover border border-slate-200');
      avatar.src = item.avatar;
      avatar.alt = `Foto de ${item.author}`;
      avatar.loading = 'lazy';
      footer.appendChild(avatar);
    }
    const meta = createEl('div');
    meta.appendChild(createEl('div', 'text-sm font-bold text-slate-950', item.author));
    const roleCompany = [item.role, item.company].filter(Boolean).join(' · ');
    if (roleCompany) {
      meta.appendChild(createEl('div', 'font-label-caps text-[10px] text-[#0891b2] uppercase font-semibold', roleCompany));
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
      pt.projects
        .filter((project) => project.featured !== false)
        .forEach((project) => {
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
