import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'
import {
  initNav, initCursor, initScrollReveals, initCounters,
  initMagnetic, initPageTransitions, initSmoothAnchor, initScrollContinuity
} from '../utils/page-init'
import { initLoader } from '../utils/loader'

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin)

async function boot() {
  await initLoader()
  initCursor()
  initNav()
  initScrollContinuity()
  initScrollReveals()
  initCounters()
  initMagnetic()
  initPageTransitions()
  initSmoothAnchor()
  initHero()
  initReelCounter()
  initAboutSection()
  initServicesShowcase()
  initTestimonials()
  ScrollTrigger.refresh()
}

function initHero() {
  const tl = gsap.timeline({ delay: 0.2 })
  tl.fromTo('.hero-eyebrow', { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.6 }, 0)
    .from('.hero-line-left', { scaleX: 0, transformOrigin: 'left', duration: 0.8 }, 0.2)
    .from('.hero-line-right', { scaleX: 0, transformOrigin: 'right', duration: 0.8 }, 0.2)
    .fromTo('.hero-title-line', { autoAlpha: 0, y: 54 }, { autoAlpha: 1, y: 0, stagger: 0.14, duration: 0.9, ease: 'power4.out' }, 0.26)
    .fromTo('.hero-desc', { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.7 }, 0.55)
    .fromTo('.hero-actions', { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.6 }, 0.72)
    .from('.hero-showcase', { y: 58, autoAlpha: 0, scale: 0.985, duration: 1, ease: 'power3.out' }, 0.9)

  gsap.from('.film-hole', { autoAlpha: 0, stagger: { each: 0.05, from: 'random' }, delay: 0.5, duration: 0.4 })

  // Parallax
  gsap.to('.hero-gradient', {
    yPercent: 20, ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 0.45 },
  })
  gsap.to('.hero-content', {
    yPercent: 15, ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 0.45 },
  })
}

function initReelCounter() {
  const el = document.getElementById('reelCounter')
  if (!el) return
  const obj = { val: 0 }
  ScrollTrigger.create({
    trigger: '.hero-reel', start: 'top 90%', once: true,
    onEnter: () => {
      gsap.to(obj, {
        val: 500, duration: 2.5, ease: 'power2.out',
        onUpdate() { el.textContent = String(Math.round(obj.val)).padStart(3, '0') },
      })
    },
  })
}

function initAboutSection() {
  const tl = gsap.timeline({ scrollTrigger: { trigger: '.about', start: 'top 70%', once: true } })
  tl.from('.about-frame', { x: -60, autoAlpha: 0, duration: 1 })
    .from('.about-badge', { scale: 0, rotation: 15, autoAlpha: 0, duration: 0.6, ease: 'back.out(1.5)' }, 0.4)
    .from('.about-content .section-title', { y: 40, autoAlpha: 0, duration: 0.8 }, 0.3)
    .from('.about-text', { y: 24, autoAlpha: 0, stagger: 0.1, duration: 0.6 }, 0.5)

  gsap.from('.portfolio-item', {
    y: 60, autoAlpha: 0, stagger: 0.1, duration: 0.8,
    scrollTrigger: { trigger: '.portfolio-grid', start: 'top 80%', once: true },
  })
}

function initServicesShowcase() {
  const section = document.querySelector<HTMLElement>('.services')
  if (!section || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  gsap.from('.services-copy > *', {
    y: 28,
    autoAlpha: 0,
    stagger: 0.11,
    duration: 0.85,
    ease: 'power3.out',
    scrollTrigger: { trigger: section, start: 'top 72%', once: true },
  })

  gsap.from('.services-photo', {
    y: 34,
    autoAlpha: 0,
    scale: 0.96,
    stagger: { each: 0.065, from: 'random' },
    duration: 0.9,
    ease: 'power3.out',
    scrollTrigger: { trigger: section, start: 'top 68%', once: true },
  })

  if (window.matchMedia('(pointer: fine)').matches) {
    gsap.utils.toArray<HTMLElement>('.services-mosaic-column').forEach((column, index) => {
      gsap.to(column, {
        y: index === 1 ? -94 : 94,
        ease: 'none',
        scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: 0.55 },
      })
    })
  }
}

function initTestimonials() {
  const testimonials = document.querySelectorAll<HTMLElement>('.testimonial')
  const dots = document.querySelectorAll<HTMLButtonElement>('.dot')
  const section = document.querySelector<HTMLElement>('.testimonials')
  if (!section || testimonials.length < 2) return
  let current = 0, timer: number

  function goTo(idx: number) {
    gsap.to(testimonials[current], { autoAlpha: 0, y: -10, duration: 0.3 })
    testimonials[current].classList.remove('active')
    dots[current].classList.remove('active')
    current = idx
    testimonials[current].classList.add('active')
    dots[current].classList.add('active')
    gsap.fromTo(testimonials[current], { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.5 })
  }

  const stopAutoplay = () => {
    window.clearInterval(timer)
  }
  const syncAutoplay = () => {
    stopAutoplay()
    if (!section.classList.contains('is-visible') || document.hidden) return
    timer = window.setInterval(() => goTo((current + 1) % testimonials.length), 5000)
  }
  const observer = new IntersectionObserver(([entry]) => {
    section.classList.toggle('is-visible', entry.isIntersecting)
    syncAutoplay()
  }, { threshold: 0.15 })
  observer.observe(section)
  document.addEventListener('visibilitychange', syncAutoplay)

  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      goTo(parseInt(dot.dataset.idx || '0', 10))
      syncAutoplay()
    })
  })
}

boot()
