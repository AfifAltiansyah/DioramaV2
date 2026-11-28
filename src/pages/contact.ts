import { gsap } from 'gsap'
import '../style.css'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'
import { initNav, initCursor, initMagnetic, initPageTransitions, initFaq, initScrollReveals, initScrollContinuity } from '../utils/page-init'

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin)

function boot() {
  gsap.from('main', { autoAlpha: 0, y: 10, duration: 0.5, delay: 0.1 })
  initCursor()
  initNav()
  initScrollContinuity()
  initMagnetic()
  initPageTransitions()
  initFaq()
  initScrollReveals()
  initPageHero()
  initForm()
  initInputAnimations()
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

function initInputAnimations() {
  const inputs = document.querySelectorAll<HTMLElement>('input, select, textarea')
  inputs.forEach((el) => {
    el.addEventListener('focus', () => {
      gsap.to(el, { borderColor: 'rgba(184,150,46,0.8)', duration: 0.3 })
    })
    el.addEventListener('blur', () => {
      gsap.to(el, { borderColor: 'rgba(184,150,46,0.2)', duration: 0.3 })
    })
  })
}

function initForm() {
  const form = document.getElementById('contactForm') as HTMLFormElement | null
  if (!form) return

  form.addEventListener('submit', (e) => {
    e.preventDefault()
    const btn = document.getElementById('submitBtn') as HTMLButtonElement
    const text = document.getElementById('submitText')!
    const originalText = text.textContent

    gsap.to(btn, { scale: 0.97, duration: 0.1 })
    gsap.to(btn, { scale: 1, duration: 0.2, delay: 0.1 })
    text.textContent = 'Mengirim…'
    btn.disabled = true

    // Animate form fields out
    gsap.to(form.querySelectorAll('input, select, textarea'), {
      borderColor: 'rgba(184,150,46,0.5)', stagger: 0.04, duration: 0.3,
    })

    setTimeout(() => {
      text.textContent = '✓ Pesan Terkirim!'
      gsap.to(btn, { background: '#4a7c59', duration: 0.4 })

      // Success particle burst
      gsap.from(btn, { scale: 0.95, duration: 0.3, ease: 'back.out(2)' })

      setTimeout(() => {
        text.textContent = originalText
        btn.disabled = false
        gsap.to(btn, { background: 'var(--gold)', duration: 0.4 })
        form.reset()
        gsap.to(form.querySelectorAll('input, select, textarea'), {
          borderColor: 'rgba(184,150,46,0.2)', stagger: 0.04, duration: 0.3,
        })
      }, 4000)
    }, 1800)
  })
}

boot()
