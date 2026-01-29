export const renderShowcase = (element) => {
  const cases = [
    { title: 'Dashboard FinTech', tag: 'Web App', color: 'bg-emerald-500' },
    { title: 'Salud Móvil', tag: 'iOS / Android', color: 'bg-blue-500' },
    { title: 'API Logística', tag: 'Backend System', color: 'bg-orange-500' },
  ]

  const casesHtml = cases.map((c, i) => `
    <div class="group relative aspect-video rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 cursor-pointer animate-on-scroll delay-${i * 100}">
      <!-- Placeholder Background -->
      <div class="absolute inset-0 bg-slate-100 dark:bg-slate-800 transition-transform duration-700 group-hover:scale-105">
         <!-- Geometric shapes simulation -->
         <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 ${c.color} rounded-full opacity-20 blur-[60px] group-hover:opacity-40 transition-opacity"></div>
         <div class="absolute inset-4 border border-slate-200 dark:border-slate-700/50 rounded-lg"></div>
         
         <!-- Animated UI Elements on Hover -->
         <div class="absolute bottom-0 left-0 right-0 h-1/2 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm transform translate-y-full group-hover:translate-y-0 transition-transform duration-500 p-6 flex flex-col justify-end">
             <span class="text-xs font-mono text-slate-500 dark:text-slate-400 mb-2">${c.tag}</span>
             <h3 class="text-xl font-bold text-slate-900 dark:text-white">${c.title}</h3>
             <div class="w-8 h-1 bg-indigo-500 mt-4 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-700 delay-100"></div>
         </div>
      </div>
      
      <!-- Static Center Icon/Logo -->
      <div class="absolute inset-0 flex items-center justify-center opacity-100 group-hover:opacity-0 transition-opacity duration-300">
         <div class="w-16 h-16 rounded-full bg-slate-200/50 dark:bg-slate-700/50 flex items-center justify-center border border-slate-300 dark:border-slate-600">
            <span class="text-2xl font-bold text-slate-500 dark:text-slate-400">${c.title[0]}</span>
         </div>
      </div>
    </div>
  `).join('')

  element.innerHTML = `
    <section class="py-24 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <div class="container mx-auto px-6">
        <div class="flex flex-col md:flex-row justify-between items-end mb-12 animate-on-scroll">
          <div>
            <h2 class="text-3xl md:text-5xl font-bold mb-4 text-slate-900 dark:text-white transition-colors">Proyectos Destacados</h2>
            <p class="text-slate-600 dark:text-slate-400 transition-colors">Ingeniería que habla por sí misma.</p>
          </div>
          <button class="hidden md:block text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-white transition-colors">
            Ver Todos los Proyectos &rarr;
          </button>
        </div>

        <div class="grid md:grid-cols-3 gap-8">
          ${casesHtml}
        </div>
        
        <div class="mt-12 text-center md:hidden">
           <button class="px-6 py-3 rounded-full border border-slate-300 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-300">Ver Todos los Proyectos</button>
        </div>
      </div>
    </section>
  `
}
