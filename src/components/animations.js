export const setupAnimations = () => {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view')

                // Trigger specific animations based on data-attributes if needed
                if (entry.target.dataset.animate) {
                    entry.target.style.animationName = entry.target.dataset.animate
                }
            }
        })
    }, observerOptions)

    document.querySelectorAll('.animate-on-scroll').forEach(el => {
        el.classList.add('opacity-0', 'translate-y-8', 'transition-all', 'duration-700', 'ease-out')
        observer.observe(el)
    })

    // Add global style for in-view state
    const style = document.createElement('style')
    style.textContent = `
    .in-view {
      opacity: 1 !important;
      transform: translateY(0) !important;
    }
  `
    document.head.appendChild(style)
}
