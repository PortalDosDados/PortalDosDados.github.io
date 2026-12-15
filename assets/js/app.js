/*
  assets/js/app.js
  Comportamento interativo do portfólio Dione Nascimento:
  - Barra de leitura e progresso de rolagem
  - Ano automático no rodapé
  - Alternância de tema claro/escuro com persistência em localStorage
  - Menu de navegação mobile responsivo
  - Destaque ativo de seção na barra de navegação (ScrollSpy)
  - Filtro interativo de projetos por categoria tecnológica
  - Rolagem suave para navegação interna
  - Carrossel de vídeos e fachada YouTube (Click-to-Play)
  - Formulário interativo de contato com proteção de privacidade
*/

document.addEventListener('DOMContentLoaded', () => {
  const YOUTUBE_VIDEO_ID_PATTERN = /^[A-Za-z0-9_-]{11}$/;

  const isSafeNavigationUrl = (rawUrl) => {
    if (typeof rawUrl !== 'string') return false;
    const trimmed = rawUrl.trim();
    if (!trimmed) return false;
    if (/^https:\/\//i.test(trimmed) || /^mailto:/i.test(trimmed)) return true;
    // Caminho relativo local (rejeita protocolo-relativo "//" e esquemas como "javascript:")
    if (trimmed.startsWith('//')) return false;
    return !/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(trimmed);
  };

  // 0. Barra de Progresso de Leitura
  const readingProgressEl = document.getElementById('readingProgress');
  if (readingProgressEl) {
    const updateReadingProgress = () => {
      const scrollY = window.scrollY || document.documentElement.scrollTop;
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progressPercent = totalHeight > 0 ? (scrollY / totalHeight) * 100 : 0;
      readingProgressEl.style.width = `${Math.min(100, Math.max(0, progressPercent))}%`;
    };
    window.addEventListener('scroll', updateReadingProgress, { passive: true });
    updateReadingProgress();
  }

  // 1. Ano automático no rodapé
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 2. Alternância de Tema Claro / Escuro
  const themeBtn = document.getElementById('themeToggleBtn');
  const themeIcon = document.getElementById('themeIcon');
  const htmlTag = document.documentElement;

  const applyThemeUI = (mode) => {
    if (mode === 'light') {
      htmlTag.classList.remove('dark');
      htmlTag.setAttribute('data-theme', 'light');
      if (themeIcon) themeIcon.textContent = 'light_mode';
      if (themeBtn) themeBtn.setAttribute('aria-label', 'Ativar modo escuro');
    } else {
      htmlTag.classList.add('dark');
      htmlTag.setAttribute('data-theme', 'dark');
      if (themeIcon) themeIcon.textContent = 'dark_mode';
      if (themeBtn) themeBtn.setAttribute('aria-label', 'Ativar modo claro');
    }
  };

  try {
    const savedTheme = localStorage.getItem('theme');
    applyThemeUI(savedTheme === 'light' ? 'light' : 'dark');
  } catch (e) {
    applyThemeUI('dark');
  }

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const nextTheme = htmlTag.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      applyThemeUI(nextTheme);
      try {
        localStorage.setItem('theme', nextTheme);
      } catch (e) {}
    });
  }

  // 3. Menu de Navegação Mobile
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileMenuIcon = document.getElementById('mobileMenuIcon');

  const closeMobileMenu = () => {
    if (!mobileMenu || !mobileMenuBtn) return;
    mobileMenu.classList.add('hidden');
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
    mobileMenuBtn.setAttribute('aria-label', 'Abrir menu de navegação');
    if (mobileMenuIcon) mobileMenuIcon.textContent = 'menu';
  };

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      const isExpanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
      if (isExpanded) {
        closeMobileMenu();
      } else {
        mobileMenu.classList.remove('hidden');
        mobileMenuBtn.setAttribute('aria-expanded', 'true');
        mobileMenuBtn.setAttribute('aria-label', 'Fechar menu de navegação');
        if (mobileMenuIcon) mobileMenuIcon.textContent = 'close';
      }
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMobileMenu);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMobileMenu();
    });
  }

  // 4. Destaque Ativo de Seção na Navbar (ScrollSpy)
  const navLinks = document.querySelectorAll('.nav-section-link');
  const observedSections = ['inicio', 'solucoes', 'especialidades', 'projetos', 'sobre', 'youtube', 'contato']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  const setActiveNavLink = (activeId) => {
    navLinks.forEach((link) => {
      const href = link.getAttribute('href');
      const isMatch = href === `#${activeId}`;
      if (isMatch) {
        link.classList.add('text-[#22d3ee]');
        link.classList.remove('text-slate-300');
      } else {
        link.classList.remove('text-[#22d3ee]');
        link.classList.add('text-slate-300');
      }
    });
  };

  if ('IntersectionObserver' in window && observedSections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveNavLink(entry.target.id);
          }
        });
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: 0 }
    );

    observedSections.forEach((sec) => observer.observe(sec));
  }

  // 5. Filtro de Projetos Interativo (compatível com renderização dinâmica)
  const filterButtons = document.querySelectorAll('.filter-btn');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.getAttribute('data-cat');
      const projectCards = document.querySelectorAll('.project-card');
      filterButtons.forEach((b) => {
        b.classList.remove('bg-primary-container', 'text-on-primary', 'font-semibold');
        b.classList.add('bg-surface-container', 'text-on-surface-variant');
      });
      btn.classList.add('bg-primary-container', 'text-on-primary', 'font-semibold');
      btn.classList.remove('bg-surface-container', 'text-on-surface-variant');

      projectCards.forEach((card) => {
        if (cat === 'all' || card.getAttribute('data-category') === cat) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // 6. Scroll Suave para Âncoras
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId && targetId !== '#') {
        const targetEl = document.querySelector(targetId);
        if (targetEl) {
          e.preventDefault();
          targetEl.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  });

  // 7. Carrossel de Vídeos do YouTube
  const videoTrack = document.getElementById('videoCarouselTrack');
  const videoPrevBtn = document.getElementById('videoPrevBtn');
  const videoNextBtn = document.getElementById('videoNextBtn');
  const videoCounter = document.getElementById('videoCounter');

  if (videoTrack) {
    const cards = videoTrack.querySelectorAll('.video-card');
    const totalCards = cards.length;

    const updateCarouselState = () => {
      const scrollLeft = videoTrack.scrollLeft;
      const maxScroll = videoTrack.scrollWidth - videoTrack.clientWidth;

      if (videoPrevBtn) {
        videoPrevBtn.disabled = scrollLeft <= 10;
      }
      if (videoNextBtn) {
        videoNextBtn.disabled = scrollLeft >= maxScroll - 10;
      }

      if (videoCounter && totalCards > 0) {
        const firstCardWidth = cards[0]?.offsetWidth || 340;
        const activeIndex = Math.min(
          totalCards,
          Math.max(1, Math.round(scrollLeft / firstCardWidth) + 1)
        );
        videoCounter.textContent = `VÍDEO ${String(activeIndex).padStart(2, '0')} / ${String(totalCards).padStart(2, '0')}`;
      }
    };

    const getScrollStep = () => {
      if (cards.length > 0) {
        return cards[0].offsetWidth + 24;
      }
      return 360;
    };

    if (videoPrevBtn) {
      videoPrevBtn.addEventListener('click', () => {
        videoTrack.scrollBy({ left: -getScrollStep(), behavior: 'smooth' });
      });
    }

    if (videoNextBtn) {
      videoNextBtn.addEventListener('click', () => {
        videoTrack.scrollBy({ left: getScrollStep(), behavior: 'smooth' });
      });
    }

    videoTrack.addEventListener('scroll', updateCarouselState, { passive: true });
    window.addEventListener('resize', updateCarouselState, { passive: true });
    updateCarouselState();
  }

  // 8. Player de Vídeo em Fachada (Click-to-Play Sob Demanda)
  document.querySelectorAll('.video-facade').forEach((facade) => {
    const playAction = () => {
      const videoId = facade.getAttribute('data-video-id');
      const videoTitle = facade.getAttribute('data-video-title') || 'Vídeo do YouTube';
      if (!videoId || !YOUTUBE_VIDEO_ID_PATTERN.test(videoId) || facade.dataset.loaded === 'true') return;

      facade.dataset.loaded = 'true';
      facade.innerHTML = '';

      const iframe = document.createElement('iframe');
      iframe.setAttribute(
        'src',
        `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?autoplay=1&rel=0`
      );
      iframe.setAttribute('title', videoTitle);
      iframe.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
      iframe.setAttribute(
        'allow',
        'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share'
      );
      iframe.setAttribute('allowfullscreen', 'true');
      iframe.className = 'w-full h-full absolute inset-0 rounded-t-lg';
      facade.appendChild(iframe);
    };

    facade.addEventListener('click', playAction);
    facade.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        playAction();
      }
    });
  });

  // 8b. Fallback seguro de thumbnails (substitui onerror inline)
  document.querySelectorAll('img[data-fallback-src]').forEach((thumbImg) => {
    const applyFallbackThumb = () => {
      if (thumbImg.dataset.fallbackApplied === 'true') return;
      const fallbackSrc = thumbImg.getAttribute('data-fallback-src');
      if (fallbackSrc && isSafeNavigationUrl(fallbackSrc)) {
        thumbImg.dataset.fallbackApplied = 'true';
        thumbImg.src = fallbackSrc;
      }
    };
    thumbImg.addEventListener('error', applyFallbackThumb);
    if (thumbImg.complete && thumbImg.naturalWidth === 0) {
      applyFallbackThumb();
    }
  });

  // 9. Utilitário de Cópia + Botão Copiar E-mail + Formulário Interativo (E-mail / LinkedIn)
  const copyTextToClipboard = async (text) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (err) {
        // Fallback abaixo
      }
    }
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    let copied = false;
    try {
      copied = document.execCommand('copy');
    } catch (err) {
      copied = false;
    }
    document.body.removeChild(textarea);
    return copied;
  };

  const copyEmailBtn = document.getElementById('copyEmailBtn');
  if (copyEmailBtn) {
    const copyEmailLabel = document.getElementById('copyEmailLabel');
    const copyEmailIcon = document.getElementById('copyEmailIcon');
    let copyResetTimer = null;

    copyEmailBtn.addEventListener('click', async () => {
      const email = copyEmailBtn.getAttribute('data-email') || 'contatoportaldosdados@gmail.com';
      const copied = await copyTextToClipboard(email);
      if (copyEmailLabel) {
        copyEmailLabel.textContent = copied ? 'E-mail copiado!' : email;
      }
      if (copyEmailIcon && copied) {
        copyEmailIcon.textContent = 'check';
      }
      if (copyResetTimer) clearTimeout(copyResetTimer);
      copyResetTimer = setTimeout(() => {
        if (copyEmailLabel) copyEmailLabel.textContent = 'Copiar E-mail';
        if (copyEmailIcon) copyEmailIcon.textContent = 'content_copy';
      }, 2500);
    });
  }

  const contactForm = document.getElementById('contactInteractiveForm');
  if (contactForm) {
    const contactConfig = (window.PORTFOLIO && window.PORTFOLIO.pt && window.PORTFOLIO.pt.contact) || {};
    const CONTACT_EMAIL = contactConfig.email || 'contatoportaldosdados@gmail.com';
    const LINKEDIN_URL = contactConfig.linkedin || 'https://www.linkedin.com/in/dione-nascimento-37287a233/';
    const feedback = document.getElementById('formFeedbackMessage');
    const linkedinBtn = document.getElementById('btnSubmitLinkedin');

    const collectBriefing = () => {
      const name = (document.getElementById('contactName')?.value || '').trim();
      const company = (document.getElementById('contactCompany')?.value || '').trim();
      const subject = (document.getElementById('contactSubject')?.value || '').trim();
      const message = (document.getElementById('contactMessage')?.value || '').trim();
      const fullSummary = `Olá Dione! Meu nome é ${name}${company ? ` (${company})` : ''}.\nFrente de interesse: ${subject}.\n\nResumo do desafio:\n${message}`;
      return { name, company, subject, message, fullSummary };
    };

    const showFeedback = (text, linkHref, linkLabel) => {
      if (!feedback) return;
      feedback.textContent = '';
      feedback.appendChild(document.createTextNode(text));
      if (linkHref && linkLabel && isSafeNavigationUrl(linkHref)) {
        const link = document.createElement('a');
        link.href = linkHref;
        if (linkHref.startsWith('http')) {
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
        }
        link.className = 'underline font-semibold ml-1';
        link.textContent = linkLabel;
        feedback.appendChild(link);
      }
      feedback.classList.remove('hidden');
    };

    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const { subject, fullSummary } = collectBriefing();
      const mailSubject = `[Portal dos Dados] ${subject}`;
      const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(fullSummary)}`;

      await copyTextToClipboard(fullSummary);
      window.location.href = mailtoHref;
      showFeedback('✓ Rascunho preparado no seu app de e-mail (e copiado para a área de transferência). ', mailtoHref, 'Abrir e-mail novamente →');
    });

    if (linkedinBtn) {
      linkedinBtn.addEventListener('click', async () => {
        if (!contactForm.reportValidity()) return;
        const { fullSummary } = collectBriefing();
        const popup = window.open(LINKEDIN_URL, '_blank', 'noopener,noreferrer');
        const copied = await copyTextToClipboard(fullSummary);
        const statusText = copied
          ? '✓ Mensagem copiada! '
          : '✓ Mensagem pronta (copie manualmente se necessário). ';
        if (!popup) {
          showFeedback(statusText, LINKEDIN_URL, 'Abrir LinkedIn →');
        } else {
          showFeedback(`${statusText}LinkedIn aberto em nova aba — basta colar e enviar.`);
        }
      });
    }
  }
});
