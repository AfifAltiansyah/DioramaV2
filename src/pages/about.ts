import { gsap } from 'gsap'
import '../style.css'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'
import { initNav, initCursor, initScrollReveals, initCounters, initMagnetic, initPageTransitions, initFaq, initScrollContinuity } from '../utils/page-init'

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin)

function boot() {
  gsap.from('main', { autoAlpha: 0, y: 10, duration: 0.5, delay: 0.1 })
  initCursor()
  initNav()
  initScrollContinuity()
  initScrollReveals()
  initCounters()
  initMagnetic()
  initPageTransitions()
  initFaq()
  initPageHero()
  initTimeline()
  initTeam()
  ScrollTrigger.refresh()
}

function initPageHero() {
  const tl = gsap.timeline()
  tl.from('.page-hero-eyebrow', { y: 20, autoAlpha: 0, duration: 0.6 })
    .from('.page-hero-title', { y: 60, autoAlpha: 0, duration: 0.9, ease: 'power4.out' }, 0.1)
    .from('.page-hero-sub', { y: 24, autoAlpha: 0, duration: 0.6 }, 0.3)
    .from('.page-hero-num', { y: 40, autoAlpha: 0, duration: 0.8, ease: 'power3.out' }, 0.2)
    .from('.page-hero-breadcrumb', { y: 10, autoAlpha: 0, duration: 0.5 }, 0.5)
  gsap.from('.film-hole', { autoAlpha: 0, stagger: { each: 0.04, from: 'random' }, delay: 0.3, duration: 0.4 })
}

function initTimeline() {
  document.querySelectorAll<HTMLElement>('.timeline-item').forEach((item, i) => {
    const isLeft = i % 2 === 0
    gsap.from(item, {
      x: isLeft ? -50 : 50, autoAlpha: 0, duration: 0.8,
      scrollTrigger: { trigger: item, start: 'top 80%', once: true },
    })
  })
  gsap.from('.timeline-dot', {
    scale: 0, autoAlpha: 0, stagger: 0.15, duration: 0.5, ease: 'back.out(2)',
    scrollTrigger: { trigger: '.timeline', start: 'top 80%', once: true },
  })
}

function initTeam() {
  gsap.from('.team-card', {
    y: 50, autoAlpha: 0, stagger: 0.12, duration: 0.7,
    scrollTrigger: { trigger: '.team-grid', start: 'top 80%', once: true },
  })
  document.querySelectorAll<HTMLElement>('.team-card').forEach((card) => {
    card.addEventListener('mouseenter', () => {
      gsap.to(card, { y: -6, duration: 0.3, ease: 'power2.out' })
    })
    card.addEventListener('mouseleave', () => {
      gsap.to(card, { y: 0, duration: 0.4, ease: 'elastic.out(1, 0.5)' })
    })
  })
}

boot()
