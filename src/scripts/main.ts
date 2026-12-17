import { uiTranslations } from '@/data/translations';
import { getActiveLanguage, initLanguageSwitcher } from '@/scripts/i18n';

const THEME_STORAGE_KEY = 'dr_theme';
const THEME_COLORS = {
  light: '#f3f5f7',
  dark: '#0e1726',
} as const;
const ALLOWED_PROJECT_FILTERS = new Set(['all', 'community', 'business', 'personal']);
const SIMPLE_EMAIL_REGEX = /^[^\s@<>()[\]\\,;:"']+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const CONTACT_TIMEOUT_MS = 30000;

let themeAnimTimer: number | undefined;

function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function isLocalHost(): boolean {
  return (
    window.location.hostname === 'localhost' ||
    window.location.hostname === '127.0.0.1'
  );
}

function getCurrentTheme(): 'light' | 'dark' {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
}

function syncThemeToggleA11y(theme: 'light' | 'dark'): void {
  const isDark = theme === 'dark';
  const lang = getActiveLanguage();
  const label =
    lang === 'en'
      ? isDark
        ? 'Switch to light mode'
        : 'Switch to dark mode'
      : isDark
        ? 'Ganti ke mode terang'
        : 'Ganti ke mode gelap';

  document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]').forEach((btn) => {
    btn.setAttribute('aria-checked', String(isDark));
    btn.setAttribute('aria-label', label);
    btn.setAttribute('title', label);
  });
}

function setTheme(theme: 'light' | 'dark', persist = true, animate = false): void {
  const root = document.documentElement;

  if (animate) {
    root.classList.add('theme-animating');
    if (themeAnimTimer !== undefined) {
      window.clearTimeout(themeAnimTimer);
    }
    themeAnimTimer = window.setTimeout(() => {
      root.classList.remove('theme-animating');
    }, 260);
  }

  root.dataset.theme = theme;
  root.style.colorScheme = theme;

  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute('content', THEME_COLORS[theme]);
  }

  if (persist) {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Abaikan jika localStorage tidak tersedia.
    }
  }

  syncThemeToggleA11y(theme);
}

function initThemeToggle(): void {
  setTheme(getCurrentTheme(), false, false);

  document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setTheme(getCurrentTheme() === 'dark' ? 'light' : 'dark', true, true);
    });
  });

  const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
  mediaQuery.addEventListener('change', (event) => {
    try {
      if (window.localStorage.getItem(THEME_STORAGE_KEY)) return;
    } catch {
      // Lanjutkan mengikuti tema sistem.
    }
    setTheme(event.matches ? 'dark' : 'light', false, true);
  });

  window.addEventListener('dr:langchange', () => {
    syncThemeToggleA11y(getCurrentTheme());
  });
}

function syncPlaceholders(): void {
  const lang = getActiveLanguage();
  document
    .querySelectorAll<HTMLInputElement | HTMLTextAreaElement>(
      '[data-placeholder-id][data-placeholder-en]'
    )
    .forEach((el) => {
      const value = lang === 'en' ? el.dataset.placeholderEn : el.dataset.placeholderId;
      if (typeof value === 'string') {
        el.placeholder = value;
      }
    });
}

function initHeaderScroll(): void {
  const header = document.querySelector<HTMLElement>('[data-dr-header]');
  if (!header) return;

  const update = () => {
    header.dataset.scrolled = String(window.scrollY > 8);
  };
  update();
  window.addEventListener('scroll', update, { passive: true });
}

function initMobileMenu(): void {
  const menuBtn = document.querySelector<HTMLButtonElement>('[data-mobile-menu-btn]');
  const drawer = document.querySelector<HTMLElement>('[data-mobile-drawer]');
  const backdrop = document.querySelector<HTMLElement>('[data-mobile-backdrop]');
  if (!menuBtn || !drawer) return;

  const setOpen = (open: boolean) => {
    drawer.hidden = !open;
    if (backdrop) backdrop.hidden = !open;
    menuBtn.setAttribute('aria-expanded', String(open));
    const lang = getActiveLanguage();
    const label =
      lang === 'en'
        ? open
          ? 'Close navigation menu'
          : 'Open navigation menu'
        : open
          ? 'Tutup menu navigasi'
          : 'Buka menu navigasi';
    menuBtn.setAttribute('aria-label', label);
    document.body.style.overflow = open ? 'hidden' : '';
  };

  menuBtn.addEventListener('click', () => {
    setOpen(menuBtn.getAttribute('aria-expanded') !== 'true');
  });

  backdrop?.addEventListener('click', () => setOpen(false));

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !drawer.hidden) {
      setOpen(false);
      menuBtn.focus();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 1120 && !drawer.hidden) {
      setOpen(false);
    }
  });

  window.addEventListener('dr:langchange', () => {
    const isOpen = menuBtn.getAttribute('aria-expanded') === 'true';
    const lang = getActiveLanguage();
    menuBtn.setAttribute(
      'aria-label',
      lang === 'en'
        ? isOpen
          ? 'Close navigation menu'
          : 'Open navigation menu'
        : isOpen
          ? 'Tutup menu navigasi'
          : 'Buka menu navigasi'
    );
  });
}

function initScrollSpy(): void {
  const navLinks = Array.from(
    document.querySelectorAll<HTMLAnchorElement>('[data-nav-section]')
  );
  if (navLinks.length === 0) return;

  const isHomePath =
    window.location.pathname === '/' || window.location.pathname === '/index.html';

  if (isHomePath) {
    navLinks.forEach((link) => {
      link.addEventListener('click', (event) => {
        const id = link.dataset.navSection;
        if (!id) return;
        const target = document.getElementById(id);
        if (!target) return;
        event.preventDefault();
        target.scrollIntoView({
          behavior: prefersReducedMotion() ? 'auto' : 'smooth',
          block: 'start',
        });
        window.history.replaceState(null, '', `/#${id}`);
      });
    });
  }

  const sectionMap = new Map<HTMLElement, HTMLAnchorElement[]>();
  navLinks.forEach((link) => {
    const id = link.dataset.navSection;
    if (!id) return;
    const section = document.getElementById(id);
    if (!section) return;
    const group = sectionMap.get(section) ?? [];
    group.push(link);
    sectionMap.set(section, group);
  });

  if (sectionMap.size === 0 || !('IntersectionObserver' in window)) return;

  let currentActive = '';
  const setActive = (sectionId: string) => {
    if (sectionId === currentActive) return;
    currentActive = sectionId;

    navLinks.forEach((link) => {
      const match = link.dataset.navSection === sectionId;
      link.classList.toggle('is-active', match);
      if (match) {
        link.setAttribute('aria-current', 'location');
      } else if (link.getAttribute('aria-current') === 'location') {
        link.removeAttribute('aria-current');
      }
    });
  };

  setActive(window.scrollY < 80 ? 'home' : window.location.hash.replace('#', '') || 'home');

  window.addEventListener(
    'scroll',
    () => {
      if (window.scrollY < 80) {
        setActive('home');
      }
    },
    { passive: true }
  );

  const observer = new IntersectionObserver(
    (entries) => {
      if (window.scrollY < 80) {
        setActive('home');
        return;
      }
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      const top = visible[0];
      if (top && top.target instanceof HTMLElement && top.target.id) {
        setActive(top.target.id);
      }
    },
    { rootMargin: '-25% 0px -60% 0px', threshold: [0.1, 0.25, 0.5] }
  );

  sectionMap.forEach((_, section) => observer.observe(section));
}

function initProfilePhotoFallback(): void {
  const img = document.querySelector<HTMLImageElement>('[data-profile-photo]');
  const fallback = document.querySelector<HTMLElement>('[data-profile-fallback]');
  if (!img || !fallback) return;

  const showFallback = () => {
    img.hidden = true;
    fallback.hidden = false;
  };

  if (img.complete && img.naturalWidth === 0) {
    showFallback();
    return;
  }

  img.addEventListener('error', showFallback, { once: true });
}

function initProjectFilter(): void {
  const buttons = document.querySelectorAll<HTMLButtonElement>('[data-project-filter]');
  const cards = document.querySelectorAll<HTMLElement>('[data-project-category]');
  if (buttons.length === 0 || cards.length === 0) return;

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const requested = btn.dataset.projectFilter ?? 'all';
      const activeFilter = ALLOWED_PROJECT_FILTERS.has(requested) ? requested : 'all';
      const animate = !prefersReducedMotion();
      let visibleIndex = 0;

      buttons.forEach((item) => {
        item.setAttribute('aria-pressed', String(item === btn));
      });

      cards.forEach((card) => {
        const category = card.dataset.projectCategory ?? '';
        const shouldHide = activeFilter !== 'all' && category !== activeFilter;
        card.hidden = shouldHide;
        card.onanimationend = null;

        if (shouldHide) return;

        card.classList.remove('dr-reveal', 'is-visible', 'dr-card-pop');
        card.style.animationDelay = '';

        if (animate) {
          void card.offsetWidth;
          card.style.animationDelay = `${Math.min(visibleIndex * 60, 180)}ms`;
          card.classList.add('dr-card-pop');
          card.onanimationend = (event: AnimationEvent) => {
            if (event.animationName !== 'dr-card-pop') return;
            card.classList.remove('dr-card-pop');
            card.style.animationDelay = '';
            card.onanimationend = null;
          };
        }

        visibleIndex += 1;
      });
    });
  });
}

function sanitizeSingleLine(value: string, maxLength: number): string {
  return value.replace(/[\r\n]+/g, ' ').trim().slice(0, maxLength);
}

function buildDraftText(
  nameInput: string,
  emailInput: string,
  subjectInput: string,
  bodyInput: string
): string {
  const lang = getActiveLanguage();
  const safeName = sanitizeSingleLine(nameInput, 100);
  const safeEmail = sanitizeSingleLine(emailInput, 120);
  const safeSubject = sanitizeSingleLine(subjectInput, 120);
  const safeBody = bodyInput.trim().slice(0, 1500);

  if (lang === 'en') {
    return [
      `Subject: ${safeSubject || 'Job or Collaboration Inquiry'}`,
      safeEmail ? `Reply-to: ${safeEmail}` : '',
      '',
      'Hi Dodi,',
      '',
      safeBody || '[Write your message or opportunity details here]',
      '',
      'Best,',
      safeName || '[Your Name / Company]',
    ]
      .filter((line, idx, arr) => !(line === '' && arr[idx - 1] === ''))
      .join('\n');
  }

  return [
    `Subjek: ${safeSubject || 'Peluang Kerja atau Kolaborasi'}`,
    safeEmail ? `Email Balasan: ${safeEmail}` : '',
    '',
    'Halo Dodi,',
    '',
    safeBody || '[Tuliskan posisi, jadwal, atau keperluan Anda]',
    '',
    'Salam,',
    safeName || '[Nama Anda / Instansi]',
  ]
    .filter((line, idx, arr) => !(line === '' && arr[idx - 1] === ''))
    .join('\n');
}

function initContactBrandIcons(): void {
  const brandIcons: ReadonlyArray<{ match: string; svg: string }> = [
    {
      match: 'mailto:',
      svg: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
    },
    {
      match: 'wa.me',
      svg: `<svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.79h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88m8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89a11.82 11.82 0 0 0-3.48-8.42Z"/></svg>`,
    },
    {
      match: 'linkedin.com',
      svg: `<svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 3A2 2 0 0 1 21 5v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z"/></svg>`,
    },
    {
      match: 'github.com',
      svg: `<svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.9 1.3 1.9 1.3 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.3-3.2-.1-.3-.6-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.7 1.7.2 2.9.1 3.2.8.8 1.3 1.9 1.3 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3Z"/></svg>`,
    },
    {
      match: 'tiktok.com',
      svg: `<svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1Z"/></svg>`,
    },
  ];

  document.querySelectorAll<HTMLElement>('.contact-card').forEach((card) => {
    const linkEl =
      card instanceof HTMLAnchorElement && card.hasAttribute('href')
        ? card
        : card.querySelector<HTMLAnchorElement>('a[href]');
    const iconWrap = card.querySelector<HTMLElement>('.contact-icon-wrap');
    if (!linkEl || !iconWrap) return;

    const href = (linkEl.getAttribute('href') ?? '').toLowerCase();
    const matched = brandIcons.find((item) => href.includes(item.match));
    if (matched) {
      iconWrap.innerHTML = matched.svg;
    }
  });
}

function initContactForm(): void {
  const form = document.querySelector<HTMLFormElement>('[data-contact-form]');
  const submitBtn = document.querySelector<HTMLButtonElement>('[data-draft-submit]');
  const submitLabel = submitBtn?.querySelector<HTMLElement>('[data-submit-label]');
  const copyBtn = document.querySelector<HTMLButtonElement>('[data-draft-copy]');
  const mailBtn = document.querySelector<HTMLButtonElement>('[data-draft-mail]');
  const feedback = document.querySelector<HTMLElement>('[data-draft-feedback]');
  const nameEl = document.querySelector<HTMLInputElement>('#draft-name');
  const emailEl = document.querySelector<HTMLInputElement>('#draft-email');
  const subjectEl = document.querySelector<HTMLInputElement>('#draft-subject');
  const messageEl = document.querySelector<HTMLTextAreaElement>('#draft-message');
  const honeyEl = form?.querySelector<HTMLInputElement>('input[name="_honey"]');

  if (!feedback) return;

  const initiallyDisabled = Boolean(submitBtn?.disabled);
  let isSending = false;

  const showFeedback = (text: string, isSuccess: boolean) => {
    feedback.textContent = text;
    feedback.classList.remove('is-ok', 'is-err');
    feedback.classList.add(isSuccess ? 'is-ok' : 'is-err');
  };

  const setInvalid = (el: HTMLInputElement | HTMLTextAreaElement | null, invalid: boolean) => {
    if (!el) return;
    if (invalid) {
      el.setAttribute('aria-invalid', 'true');
    } else {
      el.removeAttribute('aria-invalid');
    }
  };

  const clearAllInvalid = () => {
    [nameEl, emailEl, subjectEl, messageEl].forEach((el) => setInvalid(el, false));
  };

  [nameEl, emailEl, subjectEl, messageEl].forEach((el) => {
    el?.addEventListener('input', () => setInvalid(el, false));
  });

  const setSending = (sending: boolean) => {
    isSending = sending;
    if (!submitBtn) return;
    submitBtn.disabled = initiallyDisabled || sending;
    submitBtn.classList.toggle('is-loading', sending);
    if (submitLabel) {
      const lang = getActiveLanguage();
      submitLabel.textContent = sending
        ? lang === 'en'
          ? 'Sending...'
          : 'Mengirim...'
        : lang === 'en'
          ? 'Send Message'
          : 'Kirim Pesan';
    }
  };

  window.addEventListener('dr:langchange', () => {
    if (submitBtn) setSending(isSending);
  });

  if (form) {
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      if (isSending) return;
      if (honeyEl && honeyEl.value.trim() !== '') return;

      const lang = getActiveLanguage();
      const nameVal = sanitizeSingleLine(nameEl?.value ?? '', 100);
      const emailVal = sanitizeSingleLine(emailEl?.value ?? '', 120);
      const subjectVal = sanitizeSingleLine(subjectEl?.value ?? '', 120);
      const messageVal = (messageEl?.value ?? '').trim().slice(0, 1500);

      const emailBad = !SIMPLE_EMAIL_REGEX.test(emailVal);
      const subjectBad = subjectVal.length < 3;
      const messageBad = messageVal.length < 10;

      setInvalid(emailEl, emailBad);
      setInvalid(subjectEl, subjectBad);
      setInvalid(messageEl, messageBad);

      const firstInvalid = emailBad
        ? emailEl
        : subjectBad
          ? subjectEl
          : messageBad
            ? messageEl
            : null;

      if (firstInvalid) {
        firstInvalid.focus();
        showFeedback(
          lang === 'en'
            ? emailBad
              ? 'Please enter a valid reply-to email address.'
              : subjectBad
                ? 'Please enter a subject (at least 3 characters).'
                : 'Please write a message (at least 10 characters).'
            : emailBad
              ? 'Mohon isi alamat email balasan yang valid.'
              : subjectBad
                ? 'Mohon isi topik pesan (minimal 3 karakter).'
                : 'Mohon tulis isi pesan (minimal 10 karakter).',
          false
        );
        return;
      }

      const rawEndpoint = (form.dataset.endpoint ?? '').trim();
      if (!rawEndpoint) {
        showFeedback(
          lang === 'en'
            ? 'Direct sending is not configured yet. Please click Open Email App.'
            : 'Pengiriman langsung belum diaktifkan. Silakan klik tombol Buka App Email.',
          false
        );
        return;
      }

      // Normalisasi otomatis URL FormSubmit ke jalur /ajax/
      const isFormSubmit = rawEndpoint.includes('formsubmit.co');
      const targetUrl =
        isFormSubmit && !rawEndpoint.includes('/ajax/')
          ? rawEndpoint.replace('formsubmit.co/', 'formsubmit.co/ajax/')
          : rawEndpoint;

      setSending(true);
      const controller = new AbortController();
      const timer = window.setTimeout(() => controller.abort(), CONTACT_TIMEOUT_MS);

      try {
        let requestInit: RequestInit;

        if (isFormSubmit) {
          const fd = new FormData();
          fd.append('name', nameVal || 'Pengunjung Portofolio');
          fd.append('email', emailVal);
          fd.append('_replyto', emailVal);
          fd.append('_subject', `[Portofolio] ${subjectVal}`);
          fd.append('message', messageVal);
          fd.append('_template', 'table');
          fd.append('_captcha', 'false');

          requestInit = {
            method: 'POST',
            headers: { Accept: 'application/json' },
            body: fd,
            referrerPolicy: 'strict-origin-when-cross-origin',
            signal: controller.signal,
          };
        } else {
          requestInit = {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json',
            },
            body: JSON.stringify({
              name: nameVal || 'Pengunjung Portofolio',
              email: emailVal,
              _replyto: emailVal,
              subject: `[Portofolio] ${subjectVal}`,
              message: messageVal,
            }),
            referrerPolicy: 'strict-origin-when-cross-origin',
            signal: controller.signal,
          };
        }

        const response = await fetch(targetUrl, requestInit);
        const rawText = await response.text();
        let data: {
          success?: boolean | string;
          message?: string;
          error?: string;
          errors?: Array<{ message?: string }>;
        } = {};
        let isJson = false;

        try {
          const parsed: unknown = JSON.parse(rawText);
          if (parsed && typeof parsed === 'object') {
            data = parsed as typeof data;
            isJson = true;
          }
        } catch {
          // Respons server bukan JSON valid.
        }

        const firstFieldError = Array.isArray(data.errors)
          ? data.errors.find((item) => typeof item?.message === 'string')?.message
          : undefined;
        const msgText = String(firstFieldError ?? data.message ?? data.error ?? '');
        const needsActivation = /activat|confirm/i.test(msgText);
        const ok = isFormSubmit
          ? response.ok && (data.success === true || data.success === 'true')
          : response.ok &&
            data.success !== false &&
            data.success !== 'false' &&
            !data.error &&
            (!Array.isArray(data.errors) || data.errors.length === 0);

        if (ok) {
          form.reset();
          clearAllInvalid();
          showFeedback(
            lang === 'en'
              ? 'Message sent straight to Dodi’s email. Thank you!'
              : 'Pesan berhasil terkirim langsung ke email Dodi. Terima kasih!',
            true
          );
        } else if (needsActivation) {
          showFeedback(
            lang === 'en'
              ? 'One-time activation required in dodirohaedi6@gmail.com. Check inbox/Spam.'
              : 'Cek inbox atau folder Spam dodirohaedi6@gmail.com lalu klik Activate Form dari FormSubmit (cukup sekali).',
            false
          );
        } else {
          console.error('[ContactForm] Respons gagal:', response.status, rawText.slice(0, 500));
          const fallbackMsg = !isJson ? `HTTP ${response.status} (bukan JSON)` : `HTTP ${response.status}`;
          throw new Error(msgText || fallbackMsg);
        }
      } catch (err) {
        console.error('[ContactForm] Error kirim:', err);
        const isAbort = err instanceof Error && err.name === 'AbortError';
        const detail = isAbort
          ? lang === 'en'
            ? 'request timed out after 30s'
            : 'waktu koneksi habis setelah 30 detik'
          : err instanceof Error && err.message
            ? err.message
            : lang === 'en'
              ? 'network error'
              : 'kesalahan jaringan';

        showFeedback(
          lang === 'en'
            ? `Could not send directly${isLocalHost() ? ` (${detail})` : ''}. Please click Open Email App or Copy Draft.`
            : `Gagal mengirim langsung${isLocalHost() ? ` (${detail})` : ''}. Silakan klik Buka App Email atau Salin Draf.`,
          false
        );
      } finally {
        window.clearTimeout(timer);
        setSending(false);
      }
    });
  }

  // Cadangan 1: Salin Draf
  copyBtn?.addEventListener('click', async () => {
    const lang = getActiveLanguage();
    const dict = uiTranslations[lang];
    const draft = buildDraftText(
      nameEl?.value ?? '',
      emailEl?.value ?? '',
      subjectEl?.value ?? '',
      messageEl?.value ?? ''
    );

    if (!navigator.clipboard || typeof navigator.clipboard.writeText !== 'function') {
      showFeedback(dict['contact.copyFail'] ?? 'Clipboard tidak tersedia.', false);
      return;
    }

    try {
      await navigator.clipboard.writeText(draft);
      showFeedback(
        lang === 'en' ? 'Draft copied to clipboard.' : 'Draf pesan berhasil disalin.',
        true
      );
    } catch {
      showFeedback(dict['contact.copyFail'] ?? 'Gagal menyalin draf.', false);
    }
  });

  // Cadangan 2: Buka Aplikasi Email (mailto:)
  mailBtn?.addEventListener('click', () => {
    const targetEmail = (mailBtn.dataset.email ?? '').trim();
    const lang = getActiveLanguage();

    if (!targetEmail || !SIMPLE_EMAIL_REGEX.test(targetEmail)) {
      showFeedback(
        lang === 'en' ? 'Email address is not configured.' : 'Alamat email belum diaktifkan.',
        false
      );
      return;
    }

    const subject =
      sanitizeSingleLine(subjectEl?.value ?? '', 120) ||
      (lang === 'en' ? 'Job or Collaboration Inquiry' : 'Peluang Kerja atau Kolaborasi');

    const body = buildDraftText(
      nameEl?.value ?? '',
      emailEl?.value ?? '',
      subject,
      messageEl?.value ?? ''
    );

    window.location.href = `mailto:${targetEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}

function initFooterYear(): void {
  const yearEl = document.querySelector<HTMLElement>('[data-current-year]');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

function initScrollProgress(): void {
  if (document.querySelector('.dr-scroll-progress')) return;

  const wrapper = document.createElement('div');
  wrapper.className = 'dr-scroll-progress';
  wrapper.setAttribute('aria-hidden', 'true');

  const bar = document.createElement('div');
  bar.className = 'dr-scroll-progress__bar';
  wrapper.appendChild(bar);
  document.body.prepend(wrapper);

  let ticking = false;
  const update = (): void => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
    bar.style.transform = `scaleX(${ratio})`;
    ticking = false;
  };

  window.addEventListener(
    'scroll',
    () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    },
    { passive: true }
  );
  window.addEventListener('resize', update, { passive: true });
  update();
}

function initScrollReveal(): void {
  const selector = [
    '[data-reveal]',
    '.section-heading',
    '.about-prose',
    '.info-panel',
    '.project-card',
    '.case-card',
    '.skill-card',
    '.timeline-item',
    '#skills article',
    '#experience article',
    '#education article',
    '.record-card',
    '.contact-card',
    '.draft-panel',
  ].join(', ');

  const rawTargets = Array.from(document.querySelectorAll<HTMLElement>(selector));
  if (rawTargets.length === 0) return;

  const targetSet = new Set(rawTargets);
  const items = rawTargets.filter((el) => {
    if (el.classList.contains('dr-hero__content') || el.classList.contains('dr-hero__visual')) {
      return false;
    }
    let parent = el.parentElement;
    while (parent) {
      if (targetSet.has(parent)) return false;
      parent = parent.parentElement;
    }
    return true;
  });

  if (items.length === 0) return;

  const countBySection = new Map<Element, number>();
  items.forEach((el) => {
    el.classList.add('dr-reveal');
    if (el.dataset.revealDelay) return;

    const section = el.closest('section') ?? document.body;
    const idx = countBySection.get(section) ?? 0;
    countBySection.set(section, idx + 1);
    el.dataset.revealDelay = String(Math.min((idx % 4) * 80, 240));
  });

  if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.remove('dr-reveal'));
    return;
  }

  document.documentElement.classList.add('has-reveal');

  const revealElement = (el: HTMLElement): void => {
    if (el.classList.contains('is-visible')) return;
    const delay = Math.max(0, Number(el.dataset.revealDelay ?? '0'));

    window.setTimeout(() => {
      if (!el.classList.contains('dr-reveal')) return;
      el.classList.add('is-visible');

      window.setTimeout(() => {
        el.classList.remove('dr-reveal', 'is-visible');
      }, 700);
    }, delay);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const target = entry.target as HTMLElement;
        revealElement(target);
        observer.unobserve(target);
      });
    },
    { threshold: 0.06, rootMargin: '0px 0px -18px 0px' }
  );

  items.forEach((el) => {
    if (el.getBoundingClientRect().top < window.innerHeight * 0.96) {
      revealElement(el);
    } else {
      observer.observe(el);
    }
  });
}

function initSpotlightCards(): void {
  if (prefersReducedMotion() || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    return;
  }

  document
    .querySelectorAll<HTMLElement>('.project-card, .contact-card--clickable')
    .forEach((card) => {
      card.addEventListener('pointermove', (event) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${event.clientX - rect.left}px`);
        card.style.setProperty('--my', `${event.clientY - rect.top}px`);
      });
      card.addEventListener('pointerleave', () => {
        card.style.removeProperty('--mx');
        card.style.removeProperty('--my');
      });
    });
}

initLanguageSwitcher();
syncPlaceholders();
window.addEventListener('dr:langchange', syncPlaceholders);
initThemeToggle();
initHeaderScroll();
initMobileMenu();
initScrollSpy();
initProfilePhotoFallback();
initProjectFilter();
initContactBrandIcons();
initContactForm();
initFooterYear();
initScrollProgress();
initScrollReveal();
initSpotlightCards();