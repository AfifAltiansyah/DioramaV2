import { gsap } from 'gsap'
import '../style.css'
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
  initTestimonials()
  ScrollTrigger.refresh()
}

function initHero() {
  const tl = gsap.timeline({ delay: 0.2 })
  tl.to('.hero-eyebrow', { autoAlpha: 1, duration: 0.6 }, 0)
    .from('.hero-line-left', { scaleX: 0, transformOrigin: 'left', duration: 0.8 }, 0.2)
    .from('.hero-line-right', { scaleX: 0, transformOrigin: 'right', duration: 0.8 }, 0.2)
    .to('.hero-title-line', { autoAlpha: 1, stagger: 0.15, duration: 0.9, ease: 'power4.out' }, 0.4)
    .from('.hero-title-line', { y: 60, stagger: 0.15, duration: 0.9, ease: 'power4.out' }, 0.4)
    .to('.hero-title-em', { autoAlpha: 1, duration: 0.8 }, 0.6)
    .from('.hero-title-em', { y: 50, duration: 0.8, ease: 'power4.out' }, 0.6)
    .to('.hero-title-gold', { autoAlpha: 1, duration: 0.8 }, 0.8)
    .from('.hero-title-gold', { y: 40, duration: 0.8, ease: 'power4.out' }, 0.8)
    .to('.hero-desc', { autoAlpha: 1, y: 0, duration: 0.7 }, 1)
    .from('.hero-desc', { y: 24, duration: 0.7 }, 1)
    .to('.hero-actions', { autoAlpha: 1, duration: 0.6 }, 1.2)
    .from('.hero-actions', { y: 20, duration: 0.6 }, 1.2)
    .to('.hero-scroll', { autoAlpha: 1, duration: 0.6 }, 1.4)
    .to('.hero-reel', { autoAlpha: 1, duration: 0.6 }, 1.5)

  gsap.from('.film-hole', { autoAlpha: 0, stagger: { each: 0.05, from: 'random' }, delay: 0.5, duration: 0.4 })

  // Parallax
  gsap.to('.hero-gradient', {
    yPercent: 20, ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 },
  })
  gsap.to('.hero-content', {
    yPercent: 15, ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 },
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

  gsap.from('.service-card', {
    y: 50, autoAlpha: 0, stagger: 0.12, duration: 0.7,
    scrollTrigger: { trigger: '.services-grid', start: 'top 80%', once: true },
  })
  gsap.from('.portfolio-item', {
    y: 60, autoAlpha: 0, stagger: 0.1, duration: 0.8,
    scrollTrigger: { trigger: '.portfolio-grid', start: 'top 80%', once: true },
  })
}

function initTestimonials() {
  const testimonials = document.querySelectorAll<HTMLElement>('.testimonial')
  const dots = document.querySelectorAll<HTMLButtonElement>('.dot')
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

  timer = window.setInterval(() => goTo((current + 1) % testimonials.length), 5000)
  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      clearInterval(timer)
      goTo(parseInt(dot.dataset.idx || '0', 10))
      timer = window.setInterval(() => goTo((current + 1) % testimonials.length), 5000)
    })
  })
}

boot()
