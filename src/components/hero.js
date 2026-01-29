export const renderHero = (element) => {
  element.innerHTML = `
    <section class="relative min-h-screen flex items-center justify-center overflow-hidden pt-16 bg-slate-50 dark:bg-slate-900 transition-colors duration-300">
      
      <!-- Animated Background Logic Container -->
      <div id="hero-bg" class="absolute inset-0 z-0 pointer-events-none">
        <!-- Grid pattern overlay -->
        <div class="absolute inset-0 bg-[url('data:image/svg+xml,...')] opacity-5 dark:opacity-10"></div>
        <div class="absolute inset-0 dark:bg-gradient-to-b dark:from-transparent dark:via-slate-900/80 dark:to-slate-900 transition-colors duration-300"></div>
      </div>

      <div class="container mx-auto px-6 z-10 grid md:grid-cols-2 gap-12 items-center">
        
        <!-- Text Content -->
        <div class="animate-on-scroll">
          <div class="inline-flex items-center px-3 py-1 rounded-full bg-indigo-50 dark:bg-slate-800 border border-indigo-100 dark:border-slate-700 text-sm text-primary-neon mb-6 transition-colors">
            <span class="w-2 h-2 rounded-full bg-accent-neon mr-2 animate-pulse"></span>
            Versión 2.0 Live
          </div>
          <h1 class="text-5xl md:text-7xl font-bold leading-tight mb-6 text-slate-800 dark:text-white transition-colors">
            Ingeniería de <br/>
            <span class="text-gradient">Evolución Digital</span>
          </h1>
          <p class="text-lg text-slate-700 dark:text-slate-400 mb-8 max-w-lg transition-colors">
            Construimos soluciones de software escalables que impulsan el crecimiento empresarial. 
            Desde plataformas empresariales hasta apps móviles de alto rendimiento.
          </p>
          <div class="flex flex-col sm:flex-row gap-4">
            <button class="px-8 py-4 rounded-full bg-primary hover:bg-indigo-500 text-white font-bold transition-all shadow-[0_4px_20px_rgba(99,102,241,0.3)]">
              Discutir Proyecto
            </button>
            <button class="px-8 py-4 rounded-full border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800/50 text-slate-700 dark:text-white font-medium transition-all backdrop-blur-sm">
              Ver Portafolio
            </button>
          </div>
        </div>

        <!-- Visual Content: Animated Code Window -->
        <div class="animate-on-scroll delay-200">
          <div class="relative glass rounded-xl border border-slate-200 dark:border-slate-700/50 shadow-2xl overflow-hidden transform rotate-1 hover:rotate-0 transition-transform duration-500">
            <!-- Window text -->
            <div class="flex items-center space-x-2 px-4 py-3 bg-slate-100 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-700/50 transition-colors">
              <div class="w-3 h-3 rounded-full bg-red-500"></div>
              <div class="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div class="w-3 h-3 rounded-full bg-green-500"></div>
              <div class="ml-2 text-xs text-slate-500 dark:text-slate-400 font-mono">deployment.config.ts</div>
            </div>
            
            <!-- Code Area (Always Dark for realism) -->
            <div class="p-6 font-mono text-sm overflow-hidden h-[400px] bg-[#1e1e1e] dark:bg-slate-950/50 text-slate-300">
              <div id="typewriter"></div>
            </div>

            <!-- Absolute decorative elements -->
            <div class="absolute -right-10 -bottom-10 w-40 h-40 bg-primary/20 blur-[60px] rounded-full pointer-events-none"></div>
          </div>
        </div>

      </div>
    </section>
  `

  // Typewriter Effect
  const typeWriterEl = element.querySelector('#typewriter')
  const codeLines = [
    '<span class="text-purple-400">const</span> <span class="text-blue-400">App</span> = () => {',
    '  <span class="text-purple-400">const</span> [scale, setScale] = <span class="text-yellow-300">useState</span>(<span class="text-green-400">"infinite"</span>);',
    '  ',
    '  <span class="text-slate-500">// Inicializando sistemas core</span>',
    '  <span class="text-yellow-300">useEffect</span>(() => {',
    '    <span class="text-blue-400">System</span>.<span class="text-yellow-300">optimize</span>({',
    '      performance: <span class="text-green-400">100</span>,',
    '      security: <span class="text-green-400">"max"</span>',
    '    });',
    '  }, []);',
    '  ',
    '  <span class="text-purple-400">return</span> (',
    '    <span class="text-blue-300">&lt;FuturoDigital /&gt;</span>',
    '  );',
    '};'
  ]

  let lineIndex = 0

  const typeLine = () => {
    if (lineIndex < codeLines.length) {
      const line = document.createElement('div')
      line.className = 'mb-1 opacity-0 translate-x-4 transition-all duration-300'
      line.innerHTML = `<span class="text-slate-600 select-none mr-4">${lineIndex + 1}</span>` + codeLines[lineIndex]
      typeWriterEl.appendChild(line)

      // Animate in
      setTimeout(() => {
        line.classList.remove('opacity-0', 'translate-x-4')
      }, 50)

      lineIndex++
      setTimeout(typeLine, 150 + Math.random() * 200)
    } else {
      // Loop: Wait 3 seconds, then clear and restart
      setTimeout(() => {
        typeWriterEl.innerHTML = ''
        lineIndex = 0
        typeLine()
      }, 3000)
    }
  }

  // Start typing when in view
  let started = false
  const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !started) {
      started = true
      typeLine()
    }
  })
  observer.observe(element.querySelector('#typewriter'))
}
