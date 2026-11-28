import { gsap } from 'gsap'

export function initLoader(): Promise<void> {
  return new Promise((resolve) => {
    const loader = document.getElementById('loader')
    if (!loader) { resolve(); return }
    const bar = document.getElementById('loaderBar')!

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
            onComplete: () => { loader.style.display = 'none'; resolve() },
          })
        }, 400)
      } else {
        bar.style.width = `${progress}%`
      }
    }, 80)
  })
}
