import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'
import './style.css'

// ── Register GSAP plugins ──────────────────────────────────────
gsap.registerPlugin(ScrollTrigger, ScrollToPlugin)

// ── Global defaults ───────────────────────────────────────────
gsap.defaults({ ease: 'power3.out', duration: 0.8 })

// ================================================================
// LOADER
// ================================================================
function initLoader(): Promise<void> {
  return new Promise((resolve) => {
    const loader = document.getElementById('loader')!
    const bar = document.getElementById('loaderBar')!

    // Simulate load progress
    let progress = 0
    const interval = setInterval(() => {
      progress += Math.random() * 15
      if (progress >= 100) {
        progress = 100
        clearInterval(interval)
        bar.style.width = '100%'

        setTimeout(() => {
          gsap.to(loader, {
            yPercent: -100,
            duration: 1,
            ease: 'power4.inOut',
            onComplete: () => {
              loader.style.display = 'none'
              resolve()
            },
          })
        }, 400)
      } else {
        bar.style.width = `${progress}%`
      }
    }, 80)
  })
}

// ================================================================
// CUSTOM CURSOR
// ================================================================
function initCursor(): void {
  const cursor = document.getElementById('cursor')!
  const trail = document.getElementById('cursorTrail')!

  const xTo = gsap.quickTo(cursor, 'x', { duration: 0.1, ease: 'power3' })
  const yTo = gsap.quickTo(cursor, 'y', { duration: 0.1, ease: 'power3' })
  const xTrail = gsap.quickTo(trail, 'x', { duration: 0.4, ease: 'power3' })
  const yTrail = gsap.quickTo(trail, 'y', { duration: 0.4, ease: 'power3' })

  window.addEventListener('mousemove', (e) => {
    xTo(e.clientX)
    yTo(e.clientY)
    xTrail(e.clientX)
    yTrail(e.clientY)
  })

  // Scale on hover interactives
  const interactives = document.querySelectorAll<HTMLElement>('a, button, .service-card, .portfolio-thumb')
  interactives.forEach((el) => {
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

// ================================================================
// NAVIGATION
// ================================================================
function initNav(): void {
  const nav = document.getElementById('nav')!
  const hamburger = document.getElementById('hamburger')!
  const mobileMenu = document.getElementById('mobileMenu')!

  // Scroll-based nav style
  ScrollTrigger.create({
    start: 'top -60px',
    onEnter: () => nav.classList.add('scrolled'),
    onLeaveBack: () => nav.classList.remove('scrolled'),
  })

  // Mobile menu toggle
  let menuOpen = false
  hamburger.addEventListener('click', () => {
    menuOpen = !menuOpen
    mobileMenu.classList.toggle('open', menuOpen)
    // Animate hamburger lines
    const lines = hamburger.querySelectorAll('span')
    if (menuOpen) {
      gsap.to(lines[0], { rotation: 45, y: 6.5, duration: 0.3, ease: 'power2.out' })
      gsap.to(lines[1], { autoAlpha: 0, duration: 0.2 })
      gsap.to(lines[2], { rotation: -45, y: -6.5, duration: 0.3, ease: 'power2.out' })
    } else {
      gsap.to(lines[0], { rotation: 0, y: 0, duration: 0.3 })
      gsap.to(lines[1], { autoAlpha: 1, duration: 0.2 })
      gsap.to(lines[2], { rotation: 0, y: 0, duration: 0.3 })
    }
  })

  // Close mobile menu on link click
  document.querySelectorAll('.mobile-link').forEach((link) => {
    link.addEventListener('click', () => {
      menuOpen = false
      mobileMenu.classList.remove('open')
      const lines = hamburger.querySelectorAll('span')
      gsap.to(lines[0], { rotation: 0, y: 0, duration: 0.3 })
      gsap.to(lines[1], { autoAlpha: 1, duration: 0.2 })
      gsap.to(lines[2], { rotation: 0, y: 0, duration: 0.3 })
    })
  })
}

// ================================================================
// HERO ANIMATION
// ================================================================
function initHero(): void {
  const tl = gsap.timeline({ delay: 0.2 })

  tl
    // Eyebrow
    .to('.hero-eyebrow', { autoAlpha: 1, y: 0, duration: 0.6 }, 0)
    .from('.hero-line-left', { scaleX: 0, transformOrigin: 'left', duration: 0.8 }, 0.2)
    .from('.hero-line-right', { scaleX: 0, transformOrigin: 'right', duration: 0.8 }, 0.2)

    // Title lines — staggered reveal
    .to('.hero-title-line', {
      autoAlpha: 1,
      y: 0,
      stagger: 0.15,
      duration: 0.9,
      ease: 'power4.out',
    }, 0.4)
    .from('.hero-title-line', {
      y: 60,
      stagger: 0.15,
      duration: 0.9,
      ease: 'power4.out',
    }, 0.4)

    // Italic + gold
    .to('.hero-title-em', { autoAlpha: 1, y: 0, duration: 0.8 }, 0.6)
    .from('.hero-title-em', { y: 50, duration: 0.8, ease: 'power4.out' }, 0.6)
    .to('.hero-title-gold', { autoAlpha: 1, duration: 0.8 }, 0.8)
    .from('.hero-title-gold', { y: 40, duration: 0.8, ease: 'power4.out' }, 0.8)

    // Desc & CTA
    .to('.hero-desc', { autoAlpha: 1, y: 0, duration: 0.7 }, 1)
    .from('.hero-desc', { y: 24, duration: 0.7 }, 1)
    .to('.hero-actions', { autoAlpha: 1, duration: 0.6 }, 1.2)
    .from('.hero-actions', { y: 20, duration: 0.6 }, 1.2)

    // Peripheral
    .to('.hero-scroll', { autoAlpha: 1, duration: 0.6 }, 1.4)
    .to('.hero-reel', { autoAlpha: 1, duration: 0.6 }, 1.5)

  // Film holes stagger in
  gsap.from('.film-hole', {
    autoAlpha: 0,
    stagger: { each: 0.05, from: 'random' },
    delay: 0.5,
    duration: 0.4,
  })
}

// ================================================================
// REEL COUNTER
// ================================================================
function initReelCounter(): void {
  const el = document.getElementById('reelCounter')
  if (!el) return

  ScrollTrigger.create({
    trigger: '.hero-reel',
    start: 'top 90%',
    once: true,
    onEnter: () => {
      const obj = { val: 0 }
      gsap.to(obj, {
        val: 500,
        duration: 2.5,
        ease: 'power2.out',
        onUpdate() {
          el.textContent = String(Math.round(obj.val)).padStart(3, '0')
        },
      })
    },
  })
}

// ================================================================
// SCROLL-TRIGGERED SECTION REVEALS
// ================================================================
function initScrollReveals(): void {
  // Generic reveal for labeled elements
  gsap.utils.toArray<HTMLElement>('.reveal').forEach((el) => {
    gsap.to(el, {
      opacity: 1,
      y: 0,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        once: true,
      },
    })
  })

  // About section
  const aboutTl = gsap.timeline({
    scrollTrigger: { trigger: '.about', start: 'top 70%', once: true },
  })
  aboutTl
    .from('.about-frame', { x: -60, autoAlpha: 0, duration: 1 })
    .from('.about-badge', { scale: 0, rotation: 15, autoAlpha: 0, duration: 0.6, ease: 'back.out(1.5)' }, 0.4)
    .from('.about-stats .stat', { y: 30, autoAlpha: 0, stagger: 0.12, duration: 0.6 }, 0.5)
    .from('.section-label', { x: -20, autoAlpha: 0, duration: 0.6 }, 0.2)
    .from('.about-content .section-title', { y: 40, autoAlpha: 0, duration: 0.8 }, 0.3)
    .from('.about-text', { y: 24, autoAlpha: 0, stagger: 0.1, duration: 0.6 }, 0.5)
    .from('.about-content .btn', { y: 16, autoAlpha: 0, duration: 0.5 }, 0.7)

  // Stats counters
  document.querySelectorAll<HTMLElement>('.stat-num').forEach((el) => {
    const target = parseInt(el.dataset.target || '0', 10)
    const obj = { val: 0 }
    ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        gsap.to(obj, {
          val: target,
          duration: 2,
          ease: 'power2.out',
          onUpdate() {
            el.textContent = String(Math.round(obj.val))
          },
        })
      },
    })
  })

  // Services section header
  const servicesHeaderTl = gsap.timeline({
    scrollTrigger: { trigger: '.services .section-header', start: 'top 80%', once: true },
  })
  servicesHeaderTl
    .from('.services .section-label', { y: 20, autoAlpha: 0, duration: 0.6 })
    .from('.services .section-title', { y: 40, autoAlpha: 0, duration: 0.8 }, 0.1)

  // Service cards staggered
  gsap.from('.service-card', {
    y: 50,
    autoAlpha: 0,
    stagger: { amount: 0.6, from: 'start' },
    duration: 0.7,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.services-grid',
      start: 'top 80%',
      once: true,
    },
  })

  // Portfolio
  const portfolioHeaderTl = gsap.timeline({
    scrollTrigger: { trigger: '.portfolio .section-header', start: 'top 80%', once: true },
  })
  portfolioHeaderTl
    .from('.portfolio .section-label', { y: 20, autoAlpha: 0, duration: 0.6 })
    .from('.portfolio .section-title', { y: 40, autoAlpha: 0, duration: 0.8 }, 0.1)

  gsap.from('.portfolio-item', {
    y: 60,
    autoAlpha: 0,
    stagger: { amount: 0.5, from: 'start' },
    duration: 0.8,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.portfolio-grid',
      start: 'top 80%',
      once: true,
    },
  })

  // Contact section
  gsap.from('.contact-info', {
    x: -50,
    autoAlpha: 0,
    duration: 0.9,
    scrollTrigger: { trigger: '.contact', start: 'top 70%', once: true },
  })
  gsap.from('.contact-form-wrap', {
    x: 50,
    autoAlpha: 0,
    duration: 0.9,
    scrollTrigger: { trigger: '.contact', start: 'top 70%', once: true },
  })

  // Footer logo
  gsap.from('.footer-logo', {
    y: 30,
    autoAlpha: 0,
    duration: 0.8,
    scrollTrigger: { trigger: '.footer', start: 'top 90%', once: true },
  })
}

// ================================================================
// PARALLAX
// ================================================================
function initParallax(): void {
  // Hero grain subtle parallax
  gsap.to('.hero-gradient', {
    yPercent: 20,
    ease: 'none',
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',
      end: 'bottom top',
      scrub: 1,
    },
  })

  // Hero content slower scroll
  gsap.to('.hero-content', {
    yPercent: 15,
    ease: 'none',
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',
      end: 'bottom top',
      scrub: 1,
    },
  })
}

// ================================================================
// PORTFOLIO FILTER
// ================================================================
function initPortfolioFilter(): void {
  const buttons = document.querySelectorAll<HTMLButtonElement>('.filter-btn')
  const items = document.querySelectorAll<HTMLElement>('.portfolio-item')

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter || 'all'

      buttons.forEach((b) => b.classList.remove('active'))
      btn.classList.add('active')

      items.forEach((item) => {
        const cat = item.dataset.category || ''
        const show = filter === 'all' || cat === filter

        if (show) {
          gsap.to(item, { autoAlpha: 1, scale: 1, duration: 0.4, ease: 'power2.out' })
        } else {
          gsap.to(item, { autoAlpha: 0.1, scale: 0.95, duration: 0.3, ease: 'power2.in' })
        }
      })
    })
  })
}

// ================================================================
// TESTIMONIALS CAROUSEL
// ================================================================
function initTestimonials(): void {
  const testimonials = document.querySelectorAll<HTMLElement>('.testimonial')
  const dots = document.querySelectorAll<HTMLButtonElement>('.dot')
  let current = 0
  let timer: number

  function goTo(index: number): void {
    testimonials[current].classList.remove('active')
    dots[current].classList.remove('active')

    gsap.to(testimonials[current], { autoAlpha: 0, y: -10, duration: 0.3 })

    current = index
    testimonials[current].classList.add('active')
    dots[current].classList.add('active')

    gsap.fromTo(
      testimonials[current],
      { autoAlpha: 0, y: 20 },
      { autoAlpha: 1, y: 0, duration: 0.5, ease: 'power3.out' }
    )
  }

  function startTimer(): void {
    timer = window.setInterval(() => {
      goTo((current + 1) % testimonials.length)
    }, 5000)
  }

  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      clearInterval(timer)
      goTo(parseInt(dot.dataset.idx || '0', 10))
      startTimer()
    })
  })

  startTimer()
}

// ================================================================
// CONTACT FORM
// ================================================================
function initContactForm(): void {
  const form = document.getElementById('contactForm') as HTMLFormElement | null
  if (!form) return

  // Input focus animations
  const inputs = form.querySelectorAll<HTMLElement>('input, select, textarea')
  inputs.forEach((input) => {
    input.addEventListener('focus', () => {
      gsap.to(input, { borderColor: 'rgba(184, 150, 46, 0.8)', duration: 0.3 })
    })
    input.addEventListener('blur', () => {
      gsap.to(input, { borderColor: 'rgba(184, 150, 46, 0.2)', duration: 0.3 })
    })
  })

  form.addEventListener('submit', (e) => {
    e.preventDefault()
    const btn = form.querySelector<HTMLButtonElement>('button[type="submit"]')!
    const span = btn.querySelector('span')!
    const originalText = span.textContent

    // Animate submit
    gsap.to(btn, { scale: 0.97, duration: 0.1 })
    gsap.to(btn, { scale: 1, duration: 0.2, delay: 0.1 })
    span.textContent = 'Sending…'

    setTimeout(() => {
      span.textContent = '✓ Message Sent!'
      gsap.to(btn, { background: '#4a7c59', duration: 0.4 })
      setTimeout(() => {
        span.textContent = originalText
        gsap.to(btn, { background: 'var(--gold)', duration: 0.4 })
      }, 3000)
    }, 1500)
  })
}

// ================================================================
// MAGNETIC BUTTONS
// ================================================================
function initMagneticButtons(): void {
  const buttons = document.querySelectorAll<HTMLElement>('.btn-gold, .btn-outline')

  buttons.forEach((btn) => {
    const rect = btn.getBoundingClientRect()

    btn.addEventListener('mousemove', (e) => {
      const x = e.clientX - rect.left - rect.width / 2
      const y = e.clientY - rect.top - rect.height / 2
      gsap.to(btn, {
        x: x * 0.15,
        y: y * 0.15,
        duration: 0.3,
        ease: 'power2.out',
      })
    })

    btn.addEventListener('mouseleave', () => {
      gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.5)' })
    })
  })
}

// ================================================================
// SECTION LABEL LINE DRAW
// ================================================================
function initLabelLines(): void {
  gsap.utils.toArray<HTMLElement>('.section-label').forEach((label) => {
    const pseudo = label.querySelector('::before')
    ScrollTrigger.create({
      trigger: label,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        gsap.from(label, { x: -30, autoAlpha: 0, duration: 0.6, ease: 'power3.out' })
      },
    })
  })
}

// ================================================================
// SMOOTH ANCHOR SCROLLING
// ================================================================
function initSmoothScroll(): void {
  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const id = link.getAttribute('href')?.slice(1)
      if (!id) return
      const target = document.getElementById(id)
      if (!target) return
      e.preventDefault()

      const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h'), 10) || 80
      const top = target.getBoundingClientRect().top + window.scrollY - navH

      gsap.to(window, {
        scrollTo: top,
        duration: 1.2,
        ease: 'power4.inOut',
      })
    })
  })
}

// ================================================================
// BOOT
// ================================================================
async function boot(): Promise<void> {
  await initLoader()

  initCursor()
  initNav()
  initHero()
  initReelCounter()
  initScrollReveals()
  initParallax()
  initPortfolioFilter()
  initTestimonials()
  initContactForm()
  initMagneticButtons()
  initLabelLines()
  initSmoothScroll()

  // Refresh ScrollTrigger after everything
  ScrollTrigger.refresh()
}

boot()
