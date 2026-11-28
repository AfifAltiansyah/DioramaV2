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

  gsap.from('.nav-logo', { x: -24, autoAlpha: 0, duration: 0.65, delay: 0.12, ease: 'power3.out' })
  gsap.from('.nav-link', { y: -10, autoAlpha: 0, stagger: 0.08, duration: 0.5, delay: 0.2 })
}

// ── Cursor ───────────────────────────────────────────────────
export function initCursor(): void {
  if (!window.matchMedia('(pointer: fine)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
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
  const transitionKey = 'diorama-page-transition'
  const titleKey = 'diorama-page-transition-title'
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (prefersReducedMotion) {
    sessionStorage.removeItem(transitionKey)
    sessionStorage.removeItem(titleKey)
    document.documentElement.classList.remove('transition-pending')
    return
  }

  let curtain = document.querySelector<HTMLElement>('.page-transition')
  if (!curtain) {
    curtain = document.createElement('div')
    curtain.className = 'page-transition'
    curtain.setAttribute('aria-hidden', 'true')
    curtain.innerHTML = '<div class="transition-lockup"><span>DIORAMA / PRODUCTION</span><strong>Stories in motion</strong><i><b></b></i></div>'
    document.body.append(curtain)
  }

  const currentPageName = (pathname: string): string => {
    const file = pathname.split('/').pop()?.replace(/\.html?$/i, '').toLowerCase() || 'index'
    const names: Record<string, string> = { index: 'Home', about: 'Our story', portfolio: 'Selected work', services: 'What we do', contact: 'Start a project' }
    return names[file] || 'Diorama Production'
  }
  const entering = sessionStorage.getItem(transitionKey) === '1'
  const title = curtain.querySelector<HTMLElement>('.transition-lockup strong')

  if (entering) {
    if (title) title.textContent = sessionStorage.getItem(titleKey) || currentPageName(window.location.pathname)
    sessionStorage.removeItem(transitionKey)
    sessionStorage.removeItem(titleKey)
    gsap.set(curtain, { clipPath: 'inset(0 0 0 0)' })
    const main = document.querySelector<HTMLElement>('main')
    if (main) gsap.set(main, { autoAlpha: 0, y: 18, scale: 0.99, filter: 'blur(5px)' })
    document.documentElement.classList.remove('transition-pending')
    const lockup = curtain.querySelector<HTMLElement>('.transition-lockup')
    if (lockup) gsap.set(lockup, { autoAlpha: 1, y: 0 })
    const intro = gsap.timeline({ delay: 0.04, onComplete: () => curtain?.classList.add('is-hidden') })
      .to(lockup, { autoAlpha: 0, y: -10, duration: 0.24, ease: 'power2.in' }, 0)
      .to(curtain, { clipPath: 'inset(0 0 100% 0)', duration: 0.9, ease: 'power4.inOut' }, 0.08)
    if (main) intro.to(main, { autoAlpha: 1, y: 0, scale: 1, filter: 'blur(0px)', duration: 0.72, ease: 'power3.out' }, '-=0.46')
  } else {
    gsap.set(curtain, { clipPath: 'inset(100% 0 0 0)' })
    document.documentElement.classList.remove('transition-pending')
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
      if (title) title.textContent = currentPageName(destination.pathname)
      sessionStorage.setItem(transitionKey, '1')
      sessionStorage.setItem(titleKey, currentPageName(destination.pathname))
      document.getElementById('mobileMenu')?.classList.remove('open')
      const mobileMenu = document.getElementById('mobileMenu')
      if (mobileMenu) {
        mobileMenu.setAttribute('aria-hidden', 'true')
        mobileMenu.inert = true
      }
      curtain?.classList.remove('is-hidden')
      const main = document.querySelector<HTMLElement>('main')
      const lockup = curtain?.querySelector<HTMLElement>('.transition-lockup')
      const progress = curtain?.querySelector<HTMLElement>('.transition-lockup b')
      const exit = gsap.timeline({ onComplete: () => window.location.assign(destination.href) })
      if (main) exit.to(main, { autoAlpha: 0.62, y: -12, scale: 0.985, filter: 'blur(4px)', duration: 0.38, ease: 'power2.in' }, 0)
      exit.to(curtain, { clipPath: 'inset(0 0 0 0)', duration: 0.72, ease: 'power4.inOut' }, '-=0.1')
      if (lockup) exit.fromTo(lockup, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.34, ease: 'power3.out' }, '-=0.36')
      if (progress) exit.to(progress, { scaleX: 1, duration: 0.42, ease: 'power2.inOut' }, '-=0.2')
    })
  })
}

// ── Scroll continuity: one shared, scroll-linked motion language ──
export function initScrollContinuity(): void {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const finePointer = window.matchMedia('(pointer: fine)').matches

  // Smooth desktop wheel input by easing the real window scroll position.
  // ScrollTrigger continues reading native scroll, so all scrubbed scenes stay in sync.
  if (finePointer) {
    const scrollPosition = { y: window.scrollY }
    let targetY = window.scrollY
    const scrollTo = gsap.quickTo(scrollPosition, 'y', {
      duration: 0.62,
      ease: 'power3.out',
      onUpdate: () => window.scrollTo(0, scrollPosition.y),
      onComplete: () => { targetY = window.scrollY },
    })

    document.documentElement.classList.add('gsap-wheel-smooth')
    window.addEventListener('scroll', () => {
      if (!gsap.isTweening(scrollPosition)) targetY = window.scrollY
    }, { passive: true })
    const resumeNativeScroll = () => {
      gsap.killTweensOf(scrollPosition)
      scrollPosition.y = targetY = window.scrollY
    }
    window.addEventListener('pointerdown', resumeNativeScroll, { passive: true })
    window.addEventListener('keydown', (event) => {
      if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(event.key)) resumeNativeScroll()
    })

    window.addEventListener('wheel', (event) => {
      if (event.defaultPrevented || event.ctrlKey || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return

      const element = event.target instanceof Element ? event.target : null
      if (element?.closest('textarea, select, [contenteditable="true"], [data-native-scroll]')) return
      for (let parent = element?.parentElement; parent && parent !== document.body; parent = parent.parentElement) {
        const style = window.getComputedStyle(parent)
        if (!/(auto|scroll)/.test(style.overflowY) || parent.scrollHeight <= parent.clientHeight) continue
        const canScroll = event.deltaY < 0
          ? parent.scrollTop > 0
          : parent.scrollTop + parent.clientHeight < parent.scrollHeight - 1
        if (canScroll) return
      }

      const multiplier = event.deltaMode === WheelEvent.DOM_DELTA_LINE
        ? 16
        : event.deltaMode === WheelEvent.DOM_DELTA_PAGE ? window.innerHeight : 1
      const delta = event.deltaY * multiplier
      const maxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight)
      const baseY = gsap.isTweening(scrollPosition) ? targetY : window.scrollY
      const nextY = gsap.utils.clamp(0, maxY, baseY + delta)
      if (nextY === baseY) return

      event.preventDefault()
      targetY = nextY
      scrollTo(nextY)
    }, { passive: false })
  }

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
  if (finePointer) {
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
  }

  // Real portfolio photography travels through its clipped frame as visitors
  // scroll, making the parallax visible without moving the card or its caption.
  const parallaxImages = [
    ...gsap.utils.toArray<HTMLElement>('.showcase-image'),
    ...gsap.utils.toArray<HTMLElement>('.portfolio-image').slice(0, 6),
  ]
  if (finePointer) parallaxImages.forEach((image) => {
    const frame = image.closest('.portfolio-thumb, .showcase-frame') || image
    gsap.fromTo(image, { yPercent: -13, scale: 1.08 }, {
      yPercent: 13,
      scale: 1.08,
      ease: 'none',
      scrollTrigger: { trigger: frame, start: 'top bottom', end: 'bottom top', scrub: 0.8 },
    })
  })

  // Keep existing atmospheric artwork responsive on pages without photo cards.
  if (finePointer) {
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
  }

  // Section headings reverse naturally when visitors scroll back up.
  if (finePointer) gsap.utils.toArray<HTMLElement>('.section-header').forEach((heading) => {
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
  if (!window.matchMedia('(pointer: fine)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  document.querySelectorAll<HTMLElement>('.btn-gold, .btn-outline').forEach((btn) => {
    const xTo = gsap.quickTo(btn, 'x', { duration: 0.22, ease: 'power2.out' })
    const yTo = gsap.quickTo(btn, 'y', { duration: 0.22, ease: 'power2.out' })
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect()
      const x = e.clientX - rect.left - rect.width / 2
      const y = e.clientY - rect.top - rect.height / 2
      xTo(x * 0.12)
      yTo(y * 0.12)
    })
    btn.addEventListener('mouseleave', () => {
      xTo(0)
      yTo(0)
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
