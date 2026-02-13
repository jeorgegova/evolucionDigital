export const renderShowcase = (element) => {
  const cases = [
    {
      title: 'ConectaCar Col',
      tag: 'Web Platform',
      url: 'https://conectacarcol.com/',
      tech: 'React / Node.js',
      description: 'Plataforma líder en gestión automotriz con dashboard avanzado y gestión de flotas.',
      image: '/projects/conectacar.png'
    },
    {
      title: 'Star Limpiezas',
      tag: 'Corporate Web',
      url: 'https://starlimpiezas.es/',
      tech: 'Astro / Tailwind',
      description: 'Sitio corporativo de alta gama con enfoque en conversión y estética minimalista profesional.',
      image: '/projects/starlimpiezas.png'
    },
    {
      title: 'Cajas Reactiva',
      tag: 'Mobile App',
      url: 'https://apps.apple.com/co/app/cajas-reactiva/id6756031187?l=en-GB',
      tech: 'React Native / iOS',
      description: 'Herramienta industrial de precisión para el escaneo y seguimiento de activos en tiempo real.',
      image: '/projects/cajasreactiva.png'
    },
    {
      title: 'Omar App',
      tag: 'Mobile App',
      url: 'https://apps.apple.com/co/app/omar/id6742754358?l=en-GB',
      tech: 'React Native / iOS',
      description: 'Aplicación móvil de vanguardia centrada en una experiencia de usuario fluida y diseño disruptivo.',
      image: '/projects/omar.png'
    },
  ]

  const casesHtml = cases.map((c, i) => `
    <div class="group relative flex flex-col h-full rounded-[3rem] overflow-hidden bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 card-hover animate-on-scroll delay-${i * 100}">
      <!-- Header Visual Preview -->
      <div class="aspect-[16/10] relative overflow-hidden bg-slate-100 dark:bg-slate-950">
        <img src="${c.image}" alt="${c.title}" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
        <div class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center backdrop-blur-sm">
           <a href="${c.url}" target="_blank" class="px-8 py-3.5 rounded-2xl bg-white text-indigo-600 text-sm font-black shadow-2xl transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 hover:scale-110 active:scale-95 magnetic">
             EXPLORAR &nearr;
           </a>
        </div>
      </div>
      
      <!-- Content Area -->
      <div class="p-10 flex flex-col flex-grow relative overflow-hidden">
        <div class="absolute -right-8 -bottom-8 w-32 h-32 bg-indigo-500/5 rounded-full blur-3xl group-hover:bg-indigo-500/10 transition-colors"></div>
        
        <div class="flex justify-between items-start mb-6">
          <div class="px-4 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-500/20 text-[10px] uppercase font-black text-indigo-600 dark:text-teal-400 tracking-[0.2em] shadow-sm">${c.tag}</div>
          <span class="text-[10px] font-mono text-slate-400 tracking-tighter opacity-50">${c.tech}</span>
        </div>
        <h3 class="text-3xl font-bold text-slate-900 dark:text-white mb-4 tracking-tight group-hover:text-indigo-600 dark:group-hover:text-teal-400 transition-colors">${c.title}</h3>
        <p class="text-slate-600 dark:text-slate-300 leading-relaxed mb-10 text-lg opacity-80">${c.description}</p>
        
        <div class="mt-auto pt-8 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] font-black uppercase tracking-[0.2em]">
          <span class="text-slate-300 dark:text-slate-700 group-hover:text-indigo-500/50 transition-colors">Digital Evolution / 2026</span>
          <div class="w-10 h-px bg-slate-200 dark:bg-slate-800 group-hover:w-20 group-hover:bg-indigo-500 transition-all duration-700"></div>
        </div>
      </div>
    </div>
  `).join('')

  element.innerHTML = `
    <section class="py-32 bg-slate-50 dark:bg-slate-950 transition-colors duration-300 noise" id="showcase">
      <div class="container mx-auto px-6">
        <div class="max-w-3xl mb-24 animate-on-scroll">
          <div class="w-20 h-1.5 bg-indigo-600 mb-8 rounded-full"></div>
          <h2 class="text-5xl md:text-7xl font-bold mb-8 text-slate-900 dark:text-white tracking-tight leading-none">
            Ingeniería <br/>
            <span class="text-gradient">Destacada</span>
          </h2>
          <p class="text-xl md:text-2xl text-slate-600 dark:text-slate-400 leading-relaxed opacity-90">
            Una selección de nuestros desarrollos más recientes enfocados en escalabilidad masiva y experiencias de usuario de clase mundial.
          </p>
        </div>

        <div class="grid md:grid-cols-2 gap-12">
          ${casesHtml}
        </div>
      </div>
    </section>
  `
}
