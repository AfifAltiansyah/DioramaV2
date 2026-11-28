import { gsap } from 'gsap'

export function initLoader(): Promise<void> {
  return new Promise((resolve) => {
    const loader = document.getElementById('loader')
    if (!loader) { resolve(); return }
    const introKey = 'diorama-intro-seen'
    if (sessionStorage.getItem(introKey)) {
      loader.remove()
      resolve()
      return
    }
    sessionStorage.setItem(introKey, 'true')
    const bar = document.getElementById('loaderBar')
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduceMotion) {
      loader.remove()
      resolve()
      return
    }

    const percent = document.getElementById('loaderPercent')
    const status = document.getElementById('loaderStatus')
    const progress = { value: 0 }
    const updateProgress = () => {
      if (bar) bar.style.width = `${progress.value}%`
      if (percent) percent.textContent = `${String(Math.round(progress.value)).padStart(2, '0')}%`
      if (status) status.textContent = progress.value > 76 ? 'Setting the scene' : 'Preparing your first frame'
    }

    const criticalImages = Array.from(document.images).filter((image) =>
      image.closest('#loader') || image.closest('.nav') || image.closest('.showcase-frame--feature'),
    )
    const imageReady = Promise.all(criticalImages.map((image) => image.decode().catch(() => undefined)))
    const fontsReady = document.fonts?.ready.catch(() => undefined) ?? Promise.resolve()
    const minimumHold = new Promise<void>((done) => window.setTimeout(done, 650))
    const safetyTimeout = new Promise<void>((done) => window.setTimeout(done, 2200))

    const progressTween = gsap.to(progress, {
      value: 88,
      duration: 1.2,
      ease: 'power2.inOut',
      onUpdate: updateProgress,
    })

    Promise.race([
      Promise.all([imageReady, fontsReady, minimumHold]).then(() => undefined),
      safetyTimeout,
    ]).then(() => {
      progressTween.kill()
      gsap.to(progress, {
        value: 100,
        duration: 0.28,
        ease: 'power2.out',
        onUpdate: updateProgress,
        onComplete: () => {
          if (status) status.textContent = 'Ready when you are'
          gsap.timeline({ onComplete: () => { loader.remove(); resolve() } })
            .to('.loader-film', { y: -18, scale: 0.96, autoAlpha: 0, duration: 0.3, ease: 'power2.in' })
            .to(loader, { clipPath: 'inset(0 0 100% 0)', duration: 0.82, ease: 'power4.inOut' }, '-=0.02')
        },
      })
    })
  })
}
