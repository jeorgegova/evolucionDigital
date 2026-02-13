export const renderHero = (element) => {
  element.innerHTML = `
    <section class="relative min-h-screen flex items-center justify-center overflow-hidden pt-16 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      
      <!-- Dynamic Particle Background -->
      <canvas id="hero-canvas" class="absolute inset-0 z-0 opacity-40 dark:opacity-60"></canvas>
      
      <!-- Overlay for depth -->
      <div class="absolute inset-0 z-0 bg-gradient-to-b from-transparent via-transparent to-slate-50 dark:to-slate-950 pointer-events-none"></div>

      <div class="container mx-auto px-6 z-10 grid md:grid-cols-2 gap-12 items-center">
        
        <!-- Text Content -->
        <div class="animate-on-scroll">
          <div class="inline-flex items-center px-4 py-1.5 rounded-full bg-white/50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/50 text-sm font-medium text-primary-neon mb-8 backdrop-blur-sm">
            <span class="w-2 h-2 rounded-full bg-accent-neon mr-2 animate-pulse glow-sm"></span>
            Expertos en Ingeniería de Software
          </div>
          <h1 class="text-6xl md:text-8xl font-bold leading-none mb-8 text-slate-900 dark:text-white transition-colors tracking-tight">
            Evolución<br/>
            <span class="text-gradient">Digital</span>
          </h1>
          <p class="text-xl text-slate-600 dark:text-slate-400 mb-10 max-w-lg leading-relaxed">
            Transformamos ideas audaces en infraestructuras digitales de alto rendimiento. 
            Soluciones web y móviles diseñadas para la escala global.
          </p>
          <div class="flex flex-col sm:flex-row gap-5">
            <button class="px-8 py-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold transition-all shadow-[0_0_20px_rgba(79,70,229,0.4)] hover:scale-105">
              Iniciar Proyecto
            </button>
            <button class="px-8 py-4 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800/50 text-slate-900 dark:text-white font-semibold transition-all backdrop-blur-sm">
              Nuestros Proyectos
            </button>
          </div>
        </div>

        <!-- Visual Content: Animated Code Window -->
        <div class="animate-on-scroll delay-200 relative">
          <!-- Floating decorative glass -->
          <div class="absolute -top-10 -right-10 w-32 h-32 bg-indigo-500/10 rounded-full blur-3xl animate-pulse"></div>
          
          <div class="relative glass rounded-2xl border border-white/20 dark:border-slate-700/30 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.2)] dark:shadow-none overflow-hidden transform hover:scale-[1.02] transition-transform duration-700">
            <!-- Window text -->
            <div class="flex items-center justify-between px-5 py-3.5 bg-white/40 dark:bg-slate-800/40 border-b border-white/20 dark:border-slate-700/30">
              <div class="flex items-center space-x-2">
                <div class="w-3 h-3 rounded-full bg-red-400/80"></div>
                <div class="w-3 h-3 rounded-full bg-yellow-400/80"></div>
                <div class="w-3 h-3 rounded-full bg-green-400/80"></div>
              </div>
              <div class="text-[10px] text-slate-400 dark:text-slate-500 font-mono tracking-widest uppercase">deployment.ts</div>
            </div>
            
            <!-- Code Area -->
            <div class="p-8 font-mono text-sm overflow-hidden h-[420px] bg-slate-950/95 text-slate-400">
              <div id="typewriter"></div>
            </div>
          </div>
        </div>

      </div>
    </section>
  `

  // Enhanced Background System
  const initBackground = () => {
    const canvas = document.getElementById('hero-canvas')
    const ctx = canvas.getContext('2d')
    let particles = []
    let mouse = { x: null, y: null }

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', (e) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
    })
    resize()

    class Particle {
      constructor() {
        this.reset()
      }

      reset() {
        this.x = Math.random() * canvas.width
        this.y = Math.random() * canvas.height
        this.size = Math.random() * 2 + 0.5
        this.speedX = (Math.random() - 0.5) * 0.4
        this.speedY = (Math.random() - 0.5) * 0.4
        this.opacity = Math.random() * 0.5 + 0.1
        this.baseX = this.x
        this.baseY = this.y
        this.density = (Math.random() * 30) + 1
      }

      update() {
        // Simple movement
        this.x += this.speedX
        this.y += this.speedY

        // Mouse interaction (Magnetic push)
        if (mouse.x && mouse.y) {
          let dx = mouse.x - this.x
          let dy = mouse.y - this.y
          let distance = Math.sqrt(dx * dx + dy * dy)
          if (distance < 150) {
            let forceDirectionX = dx / distance
            let forceDirectionY = dy / distance
            let force = (150 - distance) / 150
            let directionX = forceDirectionX * force * this.density
            let directionY = forceDirectionY * force * this.density
            this.x -= directionX
            this.y -= directionY
          }
        }

        if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) {
          this.reset()
        }
      }

      draw() {
        ctx.fillStyle = document.documentElement.classList.contains('dark')
          ? `rgba(129, 140, 248, ${this.opacity})`
          : `rgba(99, 102, 241, ${this.opacity})`
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    for (let i = 0; i < 120; i++) {
      particles.push(new Particle())
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      particles.forEach(p => {
        p.update()
        p.draw()
      })

      // Connection lines
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const distance = Math.sqrt(dx * dx + dy * dy)

          if (distance < 150) {
            ctx.strokeStyle = document.documentElement.classList.contains('dark')
              ? `rgba(129, 140, 248, ${0.15 * (1 - distance / 150)})`
              : `rgba(99, 102, 241, ${0.15 * (1 - distance / 150)})`
            ctx.lineWidth = 0.5
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.stroke()
          }
        }
      }

      requestAnimationFrame(animate)
    }

    animate()
  }

  initBackground()

  // Magnetic Elements Implementation
  const initMagnetic = () => {
    const magnetics = element.querySelectorAll('button')
    magnetics.forEach(btn => {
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

  // Typewriter Effect
  const typeWriterEl = element.querySelector('#typewriter')
  const codeLines = [
    '<span class="text-indigo-400">import</span> { <span class="text-teal-400">Scale</span> } <span class="text-indigo-400">from</span> <span class="text-orange-300">"digital-evolution"</span>;',
    ' ',
    '<span class="text-purple-400">const</span> <span class="text-blue-400">Architecture</span> = () => {',
    '  <span class="text-purple-400">const</span> performance = <span class="text-teal-400">"optimum"</span>;',
    '  ',
    '  <span class="text-slate-500">// Initialize cluster</span>',
    '  <span class="text-teal-400">Scale</span>.<span class="text-yellow-300">deploy</span>({',
    '    strategy: <span class="text-orange-300">"zero-downtime"</span>,',
    '    regions: [<span class="text-orange-300">"global"</span>],',
    '    security: <span class="text-orange-300">"advanced"</span>',
    '  });',
    '  ',
    '  <span class="text-purple-400">return</span> <span class="text-teal-400">Success</span>;',
    '};'
  ]

  let lineIndex = 0

  const typeLine = () => {
    if (lineIndex < codeLines.length) {
      const line = document.createElement('div')
      line.className = 'mb-1.5 opacity-0 translate-x-4 transition-all duration-300'
      line.innerHTML = `<span class="text-slate-700 select-none mr-6 text-xs">${String(lineIndex + 1).padStart(2, '0')}</span>` + codeLines[lineIndex]
      typeWriterEl.appendChild(line)

      setTimeout(() => {
        line.classList.remove('opacity-0', 'translate-x-4')
      }, 50)

      lineIndex++
      setTimeout(typeLine, 100 + Math.random() * 150)
    } else {
      setTimeout(() => {
        typeWriterEl.innerHTML = ''
        lineIndex = 0
        typeLine()
      }, 4000)
    }
  }

  let started = false
  const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !started) {
      started = true
      typeLine()
    }
  })
  observer.observe(element.querySelector('#typewriter'))
}
