export const setupAnimations = () => {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view')
      }
    })
  }, observerOptions)

  // Initialize scroll reveal elements
  document.querySelectorAll('.animate-on-scroll').forEach(el => {
    el.classList.add('reveal-init')
    observer.observe(el)
  })

  // Magnetic interaction utility
  const initMagnetic = () => {
    document.querySelectorAll('.magnetic').forEach(btn => {
      btn.addEventListener('mousemove', function (e) {
        const rect = this.getBoundingClientRect()
        const x = e.clientX - rect.left - rect.width / 2
        const y = e.clientY - rect.top - rect.height / 2
        this.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`
      })
      btn.addEventListener('mouseleave', function () {
        this.style.transform = ''
      })
    })
  }

  initMagnetic()

  // Add global style for reveal states
  const style = document.createElement('style')
  style.textContent = `
    .reveal-init {
      opacity: 0;
      transform: translateY(30px);
      transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1);
    }
    .in-view {
      opacity: 1 !important;
      transform: translateY(0) !important;
    }
    .delay-100 { transition-delay: 100ms; }
    .delay-200 { transition-delay: 200ms; }
    .delay-300 { transition-delay: 300ms; }
    .delay-400 { transition-delay: 400ms; }
    .magnetic {
      transition: transform 0.2s ease-out;
    }
  `
  document.head.appendChild(style)
}
