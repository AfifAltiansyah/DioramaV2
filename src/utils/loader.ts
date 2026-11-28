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

    let progress = 0
    const interval = setInterval(() => {
      progress = Math.min(100, progress + 10 + Math.random() * 12)
      if (progress >= 100) {
        clearInterval(interval)
        if (bar) bar.style.width = '100%'

        const loaderLogo = loader.querySelector<HTMLImageElement>('.loader-logo')
        const navLogo = document.querySelector<HTMLImageElement>('.nav-logo img')
        const finish = () => {
          gsap.to(loader, {
            yPercent: -100,
            duration: 0.82,
            ease: 'power4.inOut',
            onComplete: () => { loader.remove(); resolve() },
          })
        }

        window.setTimeout(() => {
          if (!loaderLogo || !navLogo) {
            finish()
            return
          }

          const source = loaderLogo.getBoundingClientRect()
          const target = navLogo.getBoundingClientRect()
          const matchedNavLogo = navLogo.closest<HTMLElement>('.nav-logo')
          const deltaX = target.left + target.width / 2 - (source.left + source.width / 2)
          const deltaY = target.top + target.height / 2 - (source.top + source.height / 2)

          gsap.to(loaderLogo, {
            x: deltaX,
            y: deltaY,
            scale: target.width / source.width,
            duration: 0.74,
            ease: 'power3.inOut',
            onComplete: () => {
              if (matchedNavLogo) matchedNavLogo.dataset.loaderMatched = 'true'
              gsap.to(loaderLogo, { autoAlpha: 0, duration: 0.12, onComplete: finish })
            },
          })
        }, 220)
      } else {
        if (bar) bar.style.width = `${progress}%`
      }
    }, 80)
  })
}
