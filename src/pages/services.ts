import { gsap } from 'gsap'
import '../style.css'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'
import { initNav, initCursor, initScrollReveals, initMagnetic, initPageTransitions, initFaq, initScrollContinuity } from '../utils/page-init'

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin)

function boot() {
  gsap.from('main', { autoAlpha: 0, y: 10, duration: 0.5, delay: 0.1 })
  initCursor()
  initNav()
  initScrollContinuity()
  initScrollReveals()
  initMagnetic()
  initPageTransitions()
  initFaq()
  initPageHero()
  initServiceRows()
  initPackages()
  ScrollTrigger.refresh()
}

function initPageHero() {
  const tl = gsap.timeline()
  tl.from('.page-hero-eyebrow', { y: 20, autoAlpha: 0, duration: 0.6 })
    .from('.page-hero-title', { y: 60, autoAlpha: 0, duration: 0.9, ease: 'power4.out' }, 0.1)
    .from('.page-hero-sub', { y: 24, autoAlpha: 0, duration: 0.6 }, 0.3)
    .from('.page-hero-num', { y: 40, autoAlpha: 0, duration: 0.8 }, 0.2)
  gsap.from('.film-hole', { autoAlpha: 0, stagger: { each: 0.04, from: 'random' }, delay: 0.3, duration: 0.4 })
}

function initServiceRows() {
  document.querySelectorAll<HTMLElement>('.service-row').forEach((row) => {
    const isReverse = row.classList.contains('service-row--reverse')
    gsap.from(row.querySelector('.service-row-visual'), {
      x: isReverse ? 60 : -60, autoAlpha: 0, duration: 1,
      scrollTrigger: { trigger: row, start: 'top 75%', once: true },
    })
    gsap.from(row.querySelector('.service-row-content'), {
      x: isReverse ? -40 : 40, autoAlpha: 0, duration: 0.9, delay: 0.1,
      scrollTrigger: { trigger: row, start: 'top 75%', once: true },
    })
  })
}

function initPackages() {
  gsap.from('.package-card', {
    y: 50, autoAlpha: 0, stagger: 0.15, duration: 0.8, ease: 'power3.out',
    scrollTrigger: { trigger: '.packages-grid', start: 'top 80%', once: true },
  })
  document.querySelectorAll<HTMLElement>('.package-card').forEach((card) => {
    if (!card.classList.contains('package-card--featured')) {
      card.addEventListener('mouseenter', () => gsap.to(card, { y: -6, duration: 0.3 }))
      card.addEventListener('mouseleave', () => gsap.to(card, { y: 0, duration: 0.4, ease: 'elastic.out(1,0.5)' }))
    }
  })
}

boot()
