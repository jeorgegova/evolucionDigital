export const renderProcess = (element) => {
  const steps = [
    {
      num: '01',
      title: 'Descubrimiento',
      desc: 'Iniciamos con una inmersión profunda en tu negocio. Analizamos requerimientos, definimos la estrategia técnica y seleccionamos el stack ideal para asegurar escalabilidad.',
      visualId: 'visual-discovery'
    },
    {
      num: '02',
      title: 'Diseño UX/UI',
      desc: 'Transformamos ideas en prototipos interactivos. Creamos sistemas de diseño coherentes y experiencias de usuario fluidas antes de escribir una sola línea de código.',
      visualId: 'visual-design'
    },
    {
      num: '03',
      title: 'Desarrollo Ágil',
      desc: 'Construimos tu producto en sprints iterativos. Código limpio, tests automatizados y arquitectura robusta. Tienes visibilidad total del progreso semana a semana.',
      visualId: 'visual-dev'
    },
    {
      num: '04',
      title: 'Entrega & Evolución',
      desc: 'Despliegue automatizado (CI/CD), capacitación a tu equipo y entrega de documentación técnica exhaustiva. No solo entregamos, aseguramos el futuro de tu software.',
      visualId: 'visual-delivery'
    }
  ]

  const stepsHtml = steps.map((s, i) => `
    <div class="group relative flex flex-col md:flex-row items-center gap-16 lg:gap-24 mb-32 last:mb-0 animate-on-scroll">
      
      <!-- Visual Side (Alternating) -->
      <div class="w-full md:w-1/2 ${i % 2 === 1 ? 'md:order-last' : ''}">
        <div class="relative h-72 md:h-96 w-full bg-white dark:bg-slate-950 rounded-3xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-2xl transition-all duration-700 group-hover:scale-[1.02] group-hover:shadow-indigo-500/10">
           <!-- Decorative Background -->
           <div class="absolute inset-0 noise opacity-20"></div>
           <div class="absolute inset-0 bg-slate-50 dark:bg-slate-950">
             <div class="absolute inset-0 opacity-10" style="background-image: radial-gradient(#6366f1 1px, transparent 1px); background-size: 32px 32px;"></div>
           </div>
           
           <!-- Animation Container -->
           <div id="${s.visualId}" class="absolute inset-0 flex items-center justify-center">
              <!-- SVG Injected via JS -->
           </div>
        </div>
      </div>

      <!-- Text Side -->
      <div class="w-full md:w-1/2 md:px-4">
        <div class="flex items-center mb-6">
           <span class="text-7xl font-black text-slate-100 dark:text-slate-800 opacity-80 mr-6 font-mono select-none transition-colors">${s.num}</span>
           <div class="h-1 bg-indigo-500 flex-grow max-w-[80px] origin-left scale-x-0 group-[.in-view]:scale-x-100 transition-transform duration-700 delay-300 rounded-full"></div>
        </div>
        
        <h3 class="text-4xl font-bold mb-6 text-slate-900 dark:text-white transition-colors group-hover:text-indigo-600 dark:group-hover:text-indigo-400">
          ${s.title}
        </h3>
        
        <p class="text-xl text-slate-600 dark:text-slate-400 leading-relaxed transition-colors mb-8">
          ${s.desc}
        </p>

        <ul class="space-y-3 pl-2 border-l-2 border-slate-200 dark:border-slate-700">
            ${i === 0 ? '<li class="flex items-center text-slate-600 dark:text-slate-400"><span class="w-2 h-2 bg-indigo-500 rounded-full mr-3"></span>Auditoría Técnica</li><li class="flex items-center text-slate-600 dark:text-slate-400"><span class="w-2 h-2 bg-indigo-500 rounded-full mr-3"></span>Blueprint de Arquitectura</li>' : ''}
            ${i === 1 ? '<li class="flex items-center text-slate-600 dark:text-slate-400"><span class="w-2 h-2 bg-indigo-500 rounded-full mr-3"></span>Figma / Adobe XD</li><li class="flex items-center text-slate-600 dark:text-slate-400"><span class="w-2 h-2 bg-indigo-500 rounded-full mr-3"></span>Design System</li>' : ''}
            ${i === 2 ? '<li class="flex items-center text-slate-600 dark:text-slate-400"><span class="w-2 h-2 bg-indigo-500 rounded-full mr-3"></span>Sprints de 2 Semanas</li><li class="flex items-center text-slate-600 dark:text-slate-400"><span class="w-2 h-2 bg-indigo-500 rounded-full mr-3"></span>Code Reviews Rigurosos</li>' : ''}
            ${i === 3 ? '<li class="flex items-center text-slate-600 dark:text-slate-400"><span class="w-2 h-2 bg-indigo-500 rounded-full mr-3"></span>Documentación API (Swagger)</li><li class="flex items-center text-slate-600 dark:text-slate-400"><span class="w-2 h-2 bg-indigo-500 rounded-full mr-3"></span>Soporte Post-Lanzamiento</li>' : ''}
        </ul>
      </div>
    </div>
  `).join('')

  element.innerHTML = `
    <section class="py-32 bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 transition-colors duration-300 overflow-hidden">
      <div class="container mx-auto px-6">
        <div class="text-center mb-32 animate-on-scroll">
          <h2 class="text-4xl md:text-6xl font-bold mb-8 text-slate-900 dark:text-white transition-colors tracking-tight">Nuestro Proceso</h2>
          <p class="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto transition-colors leading-relaxed">
             Un flujo de trabajo transparente y eficiente, diseñado para evitar sorpresas y maximizar valor en cada etapa.
          </p>
        </div>

        <div class="relative max-w-7xl mx-auto">
          ${stepsHtml}
        </div>
      </div>
    </section>
  `

  // Inject Visual Animations with slight timeout
  setTimeout(() => {
    // 01 Discovery: Radar/Scan - Enhanced
    const discovery = element.querySelector('#visual-discovery')
    if (discovery) {
      discovery.innerHTML = `
        <div class="relative w-48 h-48 flex items-center justify-center">
          <!-- Concentric Circles -->
          <div class="absolute inset-0 border border-slate-300 dark:border-slate-600 rounded-full opacity-50"></div>
          <div class="absolute inset-12 border border-slate-300 dark:border-slate-600 rounded-full opacity-50"></div>
          <div class="absolute inset-20 border-2 border-indigo-500/30 rounded-full"></div>
          
          <!-- Core -->
          <div class="w-4 h-4 bg-indigo-500 rounded-full z-10 shadow-[0_0_15px_rgba(99,102,241,0.6)] animate-pulse"></div>
          
          <!-- Scanning Radar -->
          <div class="absolute inset-0 rounded-full overflow-hidden animate-[spin_4s_linear_infinite]">
            <div class="w-1/2 h-full bg-gradient-to-l from-indigo-500/30 via-indigo-500/5 to-transparent absolute right-0 origin-left border-r border-indigo-500/50"></div>
          </div>
          
          <!-- Data Points (Blinking) -->
          <div class="absolute top-10 right-12 w-2 h-2 bg-red-400 rounded-full animate-ping shadow-[0_0_10px_red]"></div>
          <div class="absolute bottom-12 left-10 w-2 h-2 bg-green-400 rounded-full animate-ping delay-100 shadow-[0_0_10px_green]"></div>
          <div class="absolute bottom-8 right-16 w-1.5 h-1.5 bg-yellow-400 rounded-full animate-ping delay-300"></div>
        </div>
      `
    }

    // 02 Design: UI Building Blocks - Enhanced
    const design = element.querySelector('#visual-design')
    if (design) {
      design.innerHTML = `
        <div class="relative w-full h-full max-w-sm mx-auto flex items-center justify-center">
             <!-- Screen Container -->
             <div class="relative w-64 h-48 bg-slate-100 dark:bg-slate-900 border-2 border-slate-300 dark:border-slate-600 rounded-lg shadow-xl overflow-hidden flex flex-col">
               
               <!-- 1. Header (Appears first) -->
               <div class="h-8 bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 flex items-center px-2 space-x-2 animate-[appear_0.5s_ease-out_forwards] opacity-0" style="animation-delay: 0.2s">
                 <div class="w-3 h-3 rounded-full bg-slate-300 dark:bg-slate-600"></div>
                 <div class="h-2 w-20 bg-slate-200 dark:bg-slate-700 rounded"></div>
               </div>

               <div class="flex-1 flex overflow-hidden">
                 <!-- 2. Sidebar (Appears second) -->
                 <div class="w-16 bg-slate-50 dark:bg-slate-800/50 border-r border-slate-200 dark:border-slate-700 p-2 space-y-2 animate-[slideRight_0.5s_ease-out_forwards] opacity-0" style="animation-delay: 0.6s">
                   <div class="h-2 w-8 bg-indigo-200 dark:bg-indigo-900/50 rounded"></div>
                   <div class="h-2 w-10 bg-slate-200 dark:bg-slate-700 rounded"></div>
                   <div class="h-2 w-10 bg-slate-200 dark:bg-slate-700 rounded"></div>
                   <div class="h-2 w-6 bg-slate-200 dark:bg-slate-700 rounded"></div>
                 </div>

                 <!-- Main Content -->
                 <div class="flex-1 p-3 space-y-3 bg-white dark:bg-slate-900">
                   
                   <!-- 3. Hero/Banner (Appears third) -->
                   <div class="h-16 bg-indigo-50 dark:bg-slate-800 rounded-md border border-indigo-100 dark:border-slate-700 animate-[scaleIn_0.5s_ease-out_forwards] opacity-0 origin-center" style="animation-delay: 1.0s">
                      <div class="w-full h-full flex items-center justify-center">
                         <div class="w-8 h-8 rounded-full bg-indigo-100 dark:bg-indigo-900/30"></div>
                      </div>
                   </div>

                   <!-- 4. Grid Items (Appear sequentially) -->
                   <div class="grid grid-cols-2 gap-2">
                     <div class="h-12 bg-slate-50 dark:bg-slate-800 rounded border border-slate-100 dark:border-slate-700 animate-[fadeInUp_0.4s_ease-out_forwards] opacity-0" style="animation-delay: 1.4s"></div>
                     <div class="h-12 bg-slate-50 dark:bg-slate-800 rounded border border-slate-100 dark:border-slate-700 animate-[fadeInUp_0.4s_ease-out_forwards] opacity-0" style="animation-delay: 1.6s"></div>
                   </div>

                 </div>
               </div>
               
               <!-- Mouse Cursor (Final touch) -->
               <div class="absolute bottom-4 right-4 w-4 h-4 pointer-events-none animate-[cursorMove_4s_ease-in-out_infinite] opacity-0" style="animation-delay: 2s; animation-fill-mode: forwards;">
                 <svg class="w-full h-full text-black dark:text-white drop-shadow-md" fill="currentColor" viewBox="0 0 24 24"><path d="M7 2l12 11.2-5.8.5 3.3 7.3-2.2.9-3.2-7.4-4.4 4.6z"/></svg>
               </div>

             </div>
             
             <style>
               @keyframes appear { to { opacity: 1; } }
               @keyframes slideRight { from { transform: translateX(-100%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
               @keyframes scaleIn { from { transform: scale(0.8); opacity: 0; } to { transform: scale(1); opacity: 1; } }
               @keyframes fadeInUp { from { transform: translateY(10px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
               @keyframes cursorMove { 
                 0% { opacity: 1; transform: translate(20px, 20px); }
                 40% { transform: translate(-100px, -80px); } 
                 60% { transform: translate(-100px, -80px) scale(0.9); } /* Click effect */
                 100% { opacity: 1; transform: translate(0, 0); }
               }
             </style>
        </div>
      `
    }

    // 03 Development: Typing Code & Gears - Enhanced
    const dev = element.querySelector('#visual-dev')
    if (dev) {
      dev.innerHTML = `
        <div class="flex items-center justify-center gap-6 relative">
           <!-- Code Window -->
           <div class="w-48 bg-slate-900 rounded-lg shadow-xl border border-slate-700 overflow-hidden relative z-10 transform -rotate-3 transition-transform group-hover:rotate-0 duration-500">
             <div class="h-6 bg-slate-800 border-b border-slate-700 flex items-center px-2 space-x-1.5">
               <div class="w-2 h-2 rounded-full bg-red-500"></div>
               <div class="w-2 h-2 rounded-full bg-yellow-500"></div>
               <div class="w-2 h-2 rounded-full bg-green-500"></div>
             </div>
             <div class="p-3 space-y-1.5">
               <div class="w-2/3 h-1.5 bg-purple-400 rounded animate-[pulse_1s_infinite]"></div>
               <div class="w-full h-1.5 bg-blue-400 rounded animate-[pulse_1.2s_infinite]"></div>
               <div class="w-1/2 h-1.5 bg-yellow-400 rounded animate-[pulse_0.8s_infinite]"></div>
               <div class="w-3/4 h-1.5 bg-green-400 rounded animate-[pulse_1.5s_infinite]"></div>
             </div>
           </div>

           <!-- Floating Gear System (Behind) -->
           <div class="absolute -right-8 -bottom-8 opacity-50">
             <svg class="w-24 h-24 text-slate-400 dark:text-slate-600 animate-[spin_8s_linear_infinite]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
               <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path>
               <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
             </svg>
           </div>
           
           <div class="absolute -left-4 -top-6 opacity-30">
              <svg class="w-16 h-16 text-indigo-400 animate-[spin_6s_linear_infinite_reverse]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path>
              </svg>
           </div>
        </div>
      `
    }

    // 04 Delivery: Box/Rocket - Enhanced
    const delivery = element.querySelector('#visual-delivery')
    if (delivery) {
      delivery.innerHTML = `
        <div class="relative w-full h-full flex items-center justify-center overflow-hidden">
           <!-- Rocket Main Body -->
           <div class="relative z-20 animate-[bounce_2s_infinite]">
             <svg class="w-24 h-24 text-indigo-600 dark:text-indigo-500 drop-shadow-[0_10px_10px_rgba(79,70,229,0.4)]" fill="currentColor" viewBox="0 0 20 20">
               <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z"></path>
             </svg>
             <!-- Engine Fire -->
             <div class="absolute top-full left-1/2 -translate-x-1/2 w-4 h-8 bg-orange-500 rounded-b-full blur-sm animate-[pulse_0.2s_infinite]"></div>
             <div class="absolute top-full left-1/2 -translate-x-1/2 w-2 h-5 bg-yellow-300 rounded-b-full blur-[2px] animate-[pulse_0.1s_infinite]"></div>
           </div>
           
           <!-- Motion Lines (Speed) -->
           <div class="absolute inset-0">
             <div class="absolute top-1/4 left-1/4 w-1 h-12 bg-slate-300 dark:bg-slate-600/30 rounded-full animate-[rain_0.5s_linear_infinite]"></div>
             <div class="absolute top-0 right-1/3 w-1 h-16 bg-slate-300 dark:bg-slate-600/30 rounded-full animate-[rain_0.7s_linear_infinite_0.2s]"></div>
             <div class="absolute top-1/2 left-10 w-1 h-8 bg-slate-300 dark:bg-slate-600/30 rounded-full animate-[rain_0.4s_linear_infinite_0.5s]"></div>
             <div class="absolute top-10 right-10 w-1 h-20 bg-slate-300 dark:bg-slate-600/30 rounded-full animate-[rain_0.6s_linear_infinite_0.1s]"></div>
           </div>
           
           <style>
             @keyframes rain {
               from { transform: translateY(-100%); opacity: 0; }
               50% { opacity: 1; }
               to { transform: translateY(200%); opacity: 0; }
             }
           </style>
        </div>
      `
    }

  }, 100)
}
