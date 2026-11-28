import { gsap } from 'gsap'
import '../style.css'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'
import { initNav, initCursor, initCounters, initMagnetic, initPageTransitions, initScrollContinuity } from '../utils/page-init'

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin)

function boot() {
  gsap.from('main', { autoAlpha: 0, y: 10, duration: 0.5, delay: 0.1 })
  initCursor()
  initNav()
  initScrollContinuity()
  initCounters()
  initMagnetic()
  initPageTransitions()
  initPageHero()
  initFilter()
  initPortfolioGrid()
  ScrollTrigger.refresh()
}

function initPageHero() {
  const tl = gsap.timeline()
  tl.from('.page-hero-eyebrow', { y: 20, autoAlpha: 0, duration: 0.6 })
    .from('.page-hero-title', { y: 60, autoAlpha: 0, duration: 0.9, ease: 'power4.out' }, 0.1)
    .from('.page-hero-sub', { y: 24, autoAlpha: 0, duration: 0.6 }, 0.3)
    .from('.page-hero-num', { y: 40, autoAlpha: 0, duration: 0.8 }, 0.2)
  gsap.from('.film-hole', { autoAlpha: 0, stagger: { each: 0.04, from: 'random' }, delay: 0.3, duration: 0.4 })
  gsap.from('.portfolio-statsbar', { y: 30, autoAlpha: 0, duration: 0.6, delay: 0.4 })
}

function initFilter() {
  const buttons = document.querySelectorAll<HTMLButtonElement>('.filter-btn')
  const items = document.querySelectorAll<HTMLElement>('.portfolio-item')

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter || 'all'
      buttons.forEach((b) => b.classList.remove('active'))
      btn.classList.add('active')

      items.forEach((item) => {
        const show = filter === 'all' || item.dataset.category === filter
        if (show) {
          gsap.to(item, { autoAlpha: 1, scale: 1, duration: 0.4 })
        } else {
          gsap.to(item, { autoAlpha: 0.1, scale: 0.95, duration: 0.3 })
        }
      })

      // Animate active button
      gsap.from(btn, { scale: 0.9, duration: 0.3, ease: 'back.out(1.5)' })
    })
  })
}

function initPortfolioGrid() {
  gsap.from('.portfolio-item', {
    y: 60, autoAlpha: 0, stagger: { amount: 0.8, from: 'start' }, duration: 0.8,
    scrollTrigger: { trigger: '#portfolioGrid', start: 'top 85%', once: true },
  })

  // Hover parallax effect on portfolio items
  document.querySelectorAll<HTMLElement>('.portfolio-thumb').forEach((thumb) => {
    const placeholder = thumb.querySelector<HTMLElement>('.portfolio-placeholder')
    thumb.addEventListener('mousemove', (e) => {
      const rect = thumb.getBoundingClientRect()
      const x = (e.clientX - rect.left - rect.width / 2) / rect.width
      const y = (e.clientY - rect.top - rect.height / 2) / rect.height
      if (placeholder) {
        gsap.to(placeholder, { x: x * 12, y: y * 12, duration: 0.6, ease: 'power2.out' })
      }
    })
    thumb.addEventListener('mouseleave', () => {
      if (placeholder) gsap.to(placeholder, { x: 0, y: 0, duration: 0.6 })
    })
  })
}

boot()
