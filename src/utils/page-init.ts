import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin)
gsap.defaults({ ease: 'power3.out', duration: 0.8 })

// ── Nav ──────────────────────────────────────────────────────
export function initNav(): void {
  const nav = document.getElementById('nav')
  const hamburger = document.getElementById('hamburger')
  const mobileMenu = document.getElementById('mobileMenu')
  if (!nav || !hamburger || !mobileMenu) return

  ScrollTrigger.create({
    start: 'top -60px',
    onEnter: () => nav.classList.add('scrolled'),
    onLeaveBack: () => nav.classList.remove('scrolled'),
  })

  let menuOpen = false
  hamburger.setAttribute('aria-expanded', 'false')
  mobileMenu.setAttribute('aria-hidden', 'true')
  mobileMenu.inert = true
  hamburger.addEventListener('click', () => {
    menuOpen = !menuOpen
    mobileMenu.classList.toggle('open', menuOpen)
    hamburger.setAttribute('aria-expanded', String(menuOpen))
    mobileMenu.setAttribute('aria-hidden', String(!menuOpen))
    mobileMenu.inert = !menuOpen
    const lines = hamburger.querySelectorAll('span')
    if (menuOpen) {
      gsap.to(lines[0], { rotation: 45, y: 6.5, duration: 0.3 })
      gsap.to(lines[1], { autoAlpha: 0, duration: 0.2 })
      gsap.to(lines[2], { rotation: -45, y: -6.5, duration: 0.3 })
    } else {
      gsap.to(lines[0], { rotation: 0, y: 0, duration: 0.3 })
      gsap.to(lines[1], { autoAlpha: 1, duration: 0.2 })
      gsap.to(lines[2], { rotation: 0, y: 0, duration: 0.3 })
    }
  })

  document.querySelectorAll('.mobile-link').forEach((link) => {
    link.addEventListener('click', () => {
      menuOpen = false
      mobileMenu.classList.remove('open')
      hamburger.setAttribute('aria-expanded', 'false')
      mobileMenu.setAttribute('aria-hidden', 'true')
      mobileMenu.inert = true
      const lines = hamburger.querySelectorAll('span')
      gsap.to(lines[0], { rotation: 0, y: 0, duration: 0.3 })
      gsap.to(lines[1], { autoAlpha: 1, duration: 0.2 })
      gsap.to(lines[2], { rotation: 0, y: 0, duration: 0.3 })
    })
  })

  const themeToggle = document.getElementById('themeToggle') as HTMLButtonElement | null
  if (themeToggle) {
    const savedTheme = localStorage.getItem('diorama-theme')
    if (savedTheme === 'light') document.documentElement.dataset.theme = 'light'
    const syncThemeToggle = () => {
      const light = document.documentElement.dataset.theme === 'light'
      themeToggle.setAttribute('aria-pressed', String(light))
      themeToggle.setAttribute('aria-label', light ? 'Switch to dark mode' : 'Switch to light mode')
    }
    syncThemeToggle()
    themeToggle.addEventListener('click', () => {
      const light = document.documentElement.dataset.theme !== 'light'
      document.documentElement.dataset.theme = light ? 'light' : 'dark'
      localStorage.setItem('diorama-theme', light ? 'light' : 'dark')
      syncThemeToggle()
    })
  }

  // The home loader's logo lands in the same place. Keep it still on arrival.
  const logo = nav.querySelector<HTMLElement>('.nav-logo')
  if (logo?.dataset.loaderMatched === 'true') delete logo.dataset.loaderMatched
  else gsap.from('.nav-logo', { x: -30, autoAlpha: 0, duration: 0.6, delay: 0.1 })
  gsap.from('.nav-link', { y: -10, autoAlpha: 0, stagger: 0.08, duration: 0.5, delay: 0.2 })
}

// ── Cursor ───────────────────────────────────────────────────
export function initCursor(): void {
  const cursor = document.getElementById('cursor')
  const trail = document.getElementById('cursorTrail')
  if (!cursor || !trail) return

  const xTo = gsap.quickTo(cursor, 'x', { duration: 0.1, ease: 'power3' })
  const yTo = gsap.quickTo(cursor, 'y', { duration: 0.1, ease: 'power3' })
  const xTrail = gsap.quickTo(trail, 'x', { duration: 0.4, ease: 'power3' })
  const yTrail = gsap.quickTo(trail, 'y', { duration: 0.4, ease: 'power3' })

  window.addEventListener('mousemove', (e) => {
    xTo(e.clientX); yTo(e.clientY)
    xTrail(e.clientX); yTrail(e.clientY)
  })

  document.querySelectorAll<HTMLElement>('a, button, .service-card, .portfolio-thumb, .team-card, .value-card, .package-card').forEach((el) => {
    el.addEventListener('mouseenter', () => {
      gsap.to(cursor, { scale: 2.5, duration: 0.3 })
      gsap.to(trail, { scale: 1.5, opacity: 0.3, duration: 0.3 })
    })
    el.addEventListener('mouseleave', () => {
      gsap.to(cursor, { scale: 1, duration: 0.3 })
      gsap.to(trail, { scale: 1, opacity: 0.6, duration: 0.3 })
    })
  })
}

// ── Page fade-in ─────────────────────────────────────────────
export function pageIn(): void {
  gsap.from('main', { autoAlpha: 0, y: 12, duration: 0.6, ease: 'power2.out', delay: 0.1 })
}

// ── Page transition out on link click ────────────────────────
export function initPageTransitions(): void {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const supportsCrossDocumentTransitions =
    'startViewTransition' in document && CSS.supports('view-transition-name: root')

  // Let the browser morph matching elements across full-page navigations.
  // Older browsers continue to use the animated film-frame curtain below.
  if (prefersReducedMotion || supportsCrossDocumentTransitions) return

  const transitionKey = 'diorama-page-transition'
  let curtain = document.querySelector<HTMLElement>('.page-transition')
  if (!curtain) {
    curtain = document.createElement('div')
    curtain.className = 'page-transition'
    curtain.setAttribute('aria-hidden', 'true')
    curtain.innerHTML = '<span>DIORAMA <i>·</i> FILM STUDIO</span>'
    document.body.append(curtain)
  }

  if (sessionStorage.getItem(transitionKey)) {
    sessionStorage.removeItem(transitionKey)
    gsap.set(curtain, { scaleY: 1, transformOrigin: 'top' })
    gsap.to(curtain, { scaleY: 0, duration: 0.72, delay: 0.04, ease: 'power4.inOut' })
  } else {
    gsap.set(curtain, { scaleY: 0, transformOrigin: 'bottom' })
  }

  let navigating = false
  document.querySelectorAll<HTMLAnchorElement>('a[href]').forEach((link) => {
    const href = link.getAttribute('href') || ''
    if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:') || link.hasAttribute('target') || link.hasAttribute('download')) return
    const destination = new URL(href, window.location.href)
    if (destination.origin !== window.location.origin) return
    link.addEventListener('click', (e) => {
      const event = e as MouseEvent
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      if (destination.pathname === window.location.pathname && destination.search === window.location.search && destination.hash === window.location.hash) return
      if (navigating || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      e.preventDefault()
      navigating = true
      sessionStorage.setItem(transitionKey, '1')
      document.getElementById('mobileMenu')?.classList.remove('open')
      const mobileMenu = document.getElementById('mobileMenu')
      if (mobileMenu) {
        mobileMenu.setAttribute('aria-hidden', 'true')
        mobileMenu.inert = true
      }
      gsap.to(curtain, {
        scaleY: 1,
        duration: 0.68,
        ease: 'power4.inOut',
        transformOrigin: 'bottom',
        onComplete: () => window.location.assign(destination.href),
      })
    })
  })
}

// ── Scroll continuity: one shared, scroll-linked motion language ──
export function initScrollContinuity(): void {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  const progress = document.createElement('div')
  progress.className = 'scroll-progress'
  progress.setAttribute('aria-hidden', 'true')
  progress.innerHTML = '<span></span>'
  document.body.append(progress)

  gsap.to(progress.firstElementChild, {
    scaleX: 1,
    ease: 'none',
    scrollTrigger: {
      trigger: document.documentElement,
      start: 'top top',
      end: 'max',
      scrub: 0.35,
    },
  })

  // Keep ambient light and page artwork moving at different rates as each
  // scene enters and leaves the viewport. This stays tied to native scrolling.
  gsap.utils.toArray<HTMLElement>(
    '.page-hero-gradient, .services-bg, .mission-bg, .team-bg, .awards-bg, .process-bg, .faq-bg, .cta-strip-bg',
  ).forEach((layer) => {
    const scene = layer.closest('section') || layer.parentElement
    if (!scene) return

    gsap.fromTo(layer, { yPercent: -9 }, {
      yPercent: 9,
      ease: 'none',
      scrollTrigger: { trigger: scene, start: 'top bottom', end: 'bottom top', scrub: 0.8 },
    })
  })

  // Real portfolio photography travels through its clipped frame as visitors
  // scroll, making the parallax visible without moving the card or its caption.
  gsap.utils.toArray<HTMLElement>('.portfolio-image, .showcase-image').forEach((image) => {
    const frame = image.closest('.portfolio-thumb, .showcase-frame') || image
    gsap.fromTo(image, { yPercent: -13, scale: 1.08 }, {
      yPercent: 13,
      scale: 1.08,
      ease: 'none',
      scrollTrigger: { trigger: frame, start: 'top bottom', end: 'bottom top', scrub: 0.8 },
    })
  })

  // Keep existing atmospheric artwork responsive on pages without photo cards.
  gsap.utils.toArray<HTMLElement>(
    '.story-img, .about-img-placeholder, .service-row-placeholder, .team-photo',
  ).forEach((art) => {
    const scene = art.closest('section') || art
    gsap.fromTo(art, { '--scroll-depth': '-5%' }, {
      '--scroll-depth': '5%',
      ease: 'none',
      scrollTrigger: { trigger: scene, start: 'top bottom', end: 'bottom top', scrub: 0.7 },
    })
  })

  // Section headings reverse naturally when visitors scroll back up.
  gsap.utils.toArray<HTMLElement>('.section-header').forEach((heading) => {
    gsap.fromTo(heading, { y: 24, autoAlpha: 0.72 }, {
      y: 0,
      autoAlpha: 1,
      ease: 'none',
      scrollTrigger: { trigger: heading, start: 'top 88%', end: 'top 52%', scrub: 0.55 },
    })
  })
}

// ── Generic scroll reveals ───────────────────────────────────
export function initScrollReveals(): void {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
    const dir = el.dataset.reveal || 'up'
    const from: gsap.TweenVars = { autoAlpha: 0, duration: 0.9, ease: 'power3.out' }
    if (dir === 'up') from.y = 44
    if (dir === 'left') from.x = -50
    if (dir === 'right') from.x = 50
    if (dir === 'scale') { from.scale = 0.92 }
    gsap.from(el, { ...from, scrollTrigger: { trigger: el, start: 'top 85%', once: true } })
  })

  gsap.utils.toArray<HTMLElement>('[data-stagger]').forEach((parent) => {
    gsap.from(Array.from(parent.children), {
      y: 32, scale: 0.97, autoAlpha: 0, stagger: 0.12, duration: 0.82, ease: 'power3.out',
      scrollTrigger: { trigger: parent, start: 'top 80%', once: true },
    })
  })
}

// ── Animated counters ────────────────────────────────────────
export function initCounters(): void {
  document.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => {
    const target = parseInt(el.dataset.count || '0', 10)
    const suffix = el.dataset.suffix || ''
    const obj = { val: 0 }
    ScrollTrigger.create({
      trigger: el, start: 'top 85%', once: true,
      onEnter: () => {
        gsap.to(obj, {
          val: target, duration: 2.2, ease: 'power2.out',
          onUpdate() { el.textContent = Math.round(obj.val) + suffix },
        })
      },
    })
  })
}

// ── Magnetic buttons ─────────────────────────────────────────
export function initMagnetic(): void {
  document.querySelectorAll<HTMLElement>('.btn-gold, .btn-outline').forEach((btn) => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect()
      const x = e.clientX - rect.left - rect.width / 2
      const y = e.clientY - rect.top - rect.height / 2
      gsap.to(btn, { x: x * 0.15, y: y * 0.15, duration: 0.3 })
    })
    btn.addEventListener('mouseleave', () => {
      gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1,0.5)' })
    })
  })
}

// ── FAQ accordion ────────────────────────────────────────────
export function initFaq(): void {
  document.querySelectorAll<HTMLElement>('.faq-item').forEach((item) => {
    const btn = item.querySelector<HTMLElement>('.faq-question')
    const answer = item.querySelector<HTMLElement>('.faq-answer')
    const icon = item.querySelector<HTMLElement>('.faq-icon')
    if (!btn || !answer || !icon) return

    gsap.set(answer, { height: 0, autoAlpha: 0 })

    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open')
      // Close all
      document.querySelectorAll('.faq-item.open').forEach((openItem) => {
        const a = openItem.querySelector<HTMLElement>('.faq-answer')!
        const ic = openItem.querySelector<HTMLElement>('.faq-icon')!
        openItem.classList.remove('open')
        gsap.to(a, { height: 0, autoAlpha: 0, duration: 0.35, ease: 'power2.in' })
        gsap.to(ic, { rotation: 0, duration: 0.3 })
      })
      if (!isOpen) {
        item.classList.add('open')
        gsap.set(answer, { height: 'auto', autoAlpha: 1 })
        const h = answer.offsetHeight
        gsap.fromTo(answer, { height: 0, autoAlpha: 0 }, { height: h, autoAlpha: 1, duration: 0.4, ease: 'power2.out' })
        gsap.to(icon, { rotation: 45, duration: 0.3 })
      }
    })
  })
}

// ── Smooth anchor scrolling ──────────────────────────────────
export function initSmoothAnchor(): void {
  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const id = link.getAttribute('href')?.slice(1)
      if (!id) return
      const target = document.getElementById(id)
      if (!target) return
      e.preventDefault()
      const top = target.getBoundingClientRect().top + window.scrollY - 80
      gsap.to(window, { scrollTo: top, duration: 1.2, ease: 'power4.inOut' })
    })
  })
}
