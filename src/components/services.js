export const renderServices = (element) => {
  const services = [
    {
      id: "web",
      title: "Plataformas Web & Dashboards",
      desc: "Arquitecturas Frontend modernas (React, Vue, WebComponents). Creamos interfaces inmersivas que retienen usuarios, dashboards analíticos en tiempo real y SPAs optimizadas para SEO.",
      icon: `<svg class="w-8 h-8 text-indigo-500 dark:text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>`,
    },
    {
      id: "mobile",
      title: "Ecosistemas Móviles",
      desc: "Desarrollo Nativo (Swift/Kotlin) y Cross-Platform (React Native). Integramos geolocalización, pagos, biometría y notificaciones push inteligentes para apps de alto impacto.",
      icon: `<svg class="w-8 h-8 text-pink-500 dark:text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"></path></svg>`,
    },
    {
      id: "backend",
      title: "Infraestructura & APIs",
      desc: "Backend robusto (Node.js, Go, Python). Microservicios escalables, bases de datos SQL/NoSQL optimizadas y APIs GraphQL documentadas listas para consumo masivo.",
      icon: `<svg class="w-8 h-8 text-cyan-600 dark:text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path></svg>`,
    },
    {
      id: "auto",
      title: "IA & Automatización",
      desc: "Optimización de procesos con Agentes IA y flujos n8n/Make. Chatbots contextuales, procesamiento de documentos y conexión de sistemas legacy con herramientas modernas.",
      icon: `<svg class="w-8 h-8 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>`,
    }
  ]

  const serviceCards = services.map((s, idx) => `
    <div class="service-card group relative bg-white dark:bg-slate-800/50 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 hover:border-indigo-300 dark:hover:border-slate-500 transition-all duration-300 animate-on-scroll shadow-sm hover:shadow-xl overflow-hidden" data-id="${s.id}" style="transition-delay: ${idx * 100}ms">
      
      <!-- Interactive Header -->
      <div class="relative z-10 flex items-start justify-between mb-6">
        <div class="p-3 bg-slate-50 dark:bg-slate-900 rounded-lg border border-slate-100 dark:border-slate-700 shadow-sm group-hover:scale-110 transition-transform">
          ${s.icon}
        </div>
      </div>
      
      <h3 class="relative z-10 text-xl font-bold mb-3 text-slate-900 dark:text-white transition-colors cursor-default select-none">${s.title}</h3>
      <p class="relative z-10 text-sm text-slate-600 dark:text-slate-400 mb-8 leading-relaxed transition-colors cursor-default select-none">${s.desc}</p>
      
      
      <!-- Interaction Hint (Above visual) -->
      <div class="flex justify-end mb-2 pr-1 opacity-80 group-hover:opacity-100 transition-opacity">
           <span class="text-[10px] uppercase font-bold text-indigo-500 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/30 px-2 py-0.5 rounded-md border border-indigo-100 dark:border-indigo-500/30 animate-pulse">
             ${s.id === 'web' ? 'Arrastra los elementos' : 'Interactúa'}
           </span>
      </div>

      <!-- Interactive Visual Container -->
      <div class="interactive-area relative z-10 h-48 w-full rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700/50 overflow-hidden cursor-crosshair group-hover:border-indigo-400/30 transition-colors">
        <!-- Visual Content Injected Here -->
        <!-- Title Bar -->
          <div class="h-3 bg-slate-100 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 flex items-center px-1.5 space-x-1">
            <div class="w-1.5 h-1.5 rounded-full bg-red-400"></div>
            <div class="w-1.5 h-1.5 rounded-full bg-amber-400"></div>
            <div class="w-1.5 h-1.5 rounded-full bg-green-400"></div>
          </div>
        <div id="visual-${s.id}" class="w-full h-full relative"></div>
      </div>

    </div>
  `).join('')

  element.innerHTML = `
    <section class="py-24 bg-slate-50 dark:bg-slate-950 relative transition-colors duration-300">
      <div class="container mx-auto px-6">
        <div class="text-center mb-16 animate-on-scroll">
          <span class="text-indigo-500 font-mono text-sm tracking-wider uppercase mb-2 block">Laboratorio de Soluciones</span>
          <h2 class="text-4xl md:text-5xl font-bold mb-6 text-slate-900 dark:text-white transition-colors">Nuestra Experiencia</h2>
          <p class="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto transition-colors">
            No solo escribimos código. Diseñamos sistemas vivos que responden, escalan y evolucionan.
          </p>
        </div>
        
        <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          ${serviceCards}
        </div>
      </div>
    </section>
  `

  setTimeout(() => {

    // --- 1. WEB: Draggable Dashboard Elements ---
    const webVisual = element.querySelector('#visual-web');
    if (webVisual) {
      webVisual.innerHTML = `
      
        <div class="absolute inset-0 bg-slate-200 dark:bg-slate-800/50 grid-bg"></div>
        
        <!-- Draggable Widget 2: User Profile -->
       <div class="draggable-widget absolute top-4 right-4 w-16 h-24 bg-white dark:bg-slate-800 rounded-md shadow-md border border-slate-200 dark:border-slate-600 cursor-grab active:cursor-grabbing hover:ring-1 ring-pink-400 transition-shadow">
          <div class="flex flex-col items-center pt-2">
            <div class="w-6 h-6 bg-slate-200 dark:bg-slate-600 rounded-full mb-1.5"></div>
            <div class="w-10 h-1.5 bg-slate-200 dark:bg-slate-600 rounded mb-1"></div>
            <div class="w-6 h-1.5 bg-slate-100 dark:bg-slate-700 rounded"></div>
            <div class="mt-3 w-14 h-5 bg-pink-100 dark:bg-pink-900/30 rounded text-[7px] flex items-center justify-center text-pink-500 font-bold">
              CONTACTO
            </div>
          </div>
        </div>


        <div class="draggable-widget absolute top-10 right-6 w-28 bg-white dark:bg-slate-800 rounded-md shadow-md border border-slate-200 dark:border-slate-600 cursor-grab active:cursor-grabbing hover:ring-1 ring-emerald-400 transition-shadow p-2 flex flex-col space-y-1.5">

        <!-- Header -->
        <div class="flex items-center justify-between">
          <span class="text-[8px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
            Analytics
          </span>
          <div class="w-1 h-1 rounded-full bg-emerald-500 animate-pulse"></div>
        </div>

        <!-- Metrics -->
        <div class="flex justify-between items-center">

          <!-- Visitas -->
          <div class="flex items-center space-x-1">
            <div class="w-5 h-5 rounded bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
              <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M2.458 12C3.732 7.943 7.523 5 12 5
                    c4.478 0 8.268 2.943 9.542 7
                    -1.274 4.057 -5.064 7 -9.542 7
                    -4.477 0 -8.268 -2.943 -9.542 -7z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            </div>
            <div class="leading-none">
              <div class="text-[10px] font-bold text-slate-800 dark:text-white">10</div>
              <div class="text-[7px] text-slate-400">Visitas</div>
            </div>
          </div>

          <!-- Divider -->
          <div class="w-px h-5 bg-slate-200 dark:bg-slate-700"></div>

          <!-- Ventas -->
          <div class="flex items-center space-x-1">
            <div class="w-5 h-5 rounded bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
              <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M12 8c-3.866 0-7 1.79-7 4
                    s3.134 4 7 4
                    7-1.79 7-4
                    -3.134-4-7-4z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M5 12v4c0 2.21 3.134 4 7 4
                    s7-1.79 7-4v-4" />
              </svg>
            </div>
            <div class="leading-none">
              <div class="text-[10px] font-bold text-slate-800 dark:text-white">7</div>
              <div class="text-[7px] text-slate-400">Ventas</div>
            </div>
          </div>

        </div>
      </div>


        <!-- Draggable Widget: Dashboard Window -->
       <div class="draggable-widget absolute top-10 left-6 w-28 bg-white dark:bg-slate-800 rounded-md shadow-md border border-slate-200 dark:border-slate-600 cursor-grab active:cursor-grabbing hover:ring-1 ring-emerald-400 transition-shadow p-2 flex flex-col">
  

          <!-- Body -->
          <div class="flex mt-1 overflow-hidden">
            
            <!-- Sidebar -->
            <div class="w-8 bg-slate-50 dark:bg-slate-800/50 border-r border-slate-100 dark:border-slate-700 p-1 flex flex-col space-y-1">
              <div class="w-full h-1 rounded-full bg-slate-200 dark:bg-slate-600"></div>
              <div class="w-3/4 h-1 rounded-full bg-slate-200 dark:bg-slate-600"></div>
              <div class="w-full h-1 rounded-full bg-slate-200 dark:bg-slate-600"></div>
            </div>

            <!-- Content -->
            <div class="flex-1 p-1 space-y-1">
              
              <div class="flex justify-between items-center">
                <div class="w-10 h-1.5 bg-slate-100 dark:bg-slate-700 rounded"></div>
                <div class="w-3 h-3 bg-indigo-50 dark:bg-slate-700 rounded-full"></div>
              </div>

              <!-- Charts -->
              <div class="flex items-end space-x-0.5 h-8 w-full border-b border-slate-100 dark:border-slate-700/50">
                <div class="flex-1 bg-indigo-200 dark:bg-indigo-900/40 rounded-t-sm h-[40%]"></div>
                <div class="flex-1 bg-indigo-300 dark:bg-indigo-800/60 rounded-t-sm h-[70%]"></div>
                <div class="flex-1 bg-indigo-400 dark:bg-indigo-700/80 rounded-t-sm h-[50%]"></div>
                <div class="flex-1 bg-indigo-500 dark:bg-indigo-600 rounded-t-sm h-[85%]"></div>
              </div>

              <div class="grid grid-cols-2 gap-1">
                <div class="h-3 bg-slate-50 dark:bg-slate-800 rounded"></div>
                <div class="h-3 bg-slate-50 dark:bg-slate-800 rounded"></div>
              </div>
            </div>
          </div>
        </div>

      `;

      // Drag Logic
      const container = webVisual.closest('.interactive-area');
      let activeItem = null;
      let offset = { x: 0, y: 0 };

      const widgets = webVisual.querySelectorAll('.draggable-widget');
      widgets.forEach(w => {
        w.addEventListener('mousedown', (e) => {
          activeItem = w;
          const rect = w.getBoundingClientRect();
          const containerRect = container.getBoundingClientRect();

          // 1. Calculate current visual position relative to container
          const currentLeft = rect.left - containerRect.left;
          const currentTop = rect.top - containerRect.top - 12;

          // 2. Clear all conflicting layout styles
          w.style.bottom = 'auto';
          w.style.right = 'auto';
          w.style.transform = 'none';

          // 3. Set explicit pixel coordinates
          w.style.left = `${currentLeft}px`;
          w.style.top = `${currentTop}px`;

          // 4. Calculate proper mouse offset
          offset.x = e.clientX - rect.left;
          offset.y = e.clientY - rect.top + 12;

          w.style.zIndex = 50;
        });
      });

      container.addEventListener('mousemove', (e) => {
        if (!activeItem) return;
        e.preventDefault();

        const rect = container.getBoundingClientRect();
        let x = e.clientX - rect.left - offset.x;
        let y = e.clientY - rect.top - offset.y;

        // Bounds checking
        const wRect = activeItem.getBoundingClientRect();
        if (x < 0) x = 0;
        if (y < 0) y = 0;
        if (x + wRect.width > rect.width) x = rect.width - wRect.width;
        if (y + wRect.height > rect.height) y = rect.height - wRect.height;

        activeItem.style.left = x + 'px';
        activeItem.style.top = y + 'px';
        activeItem.style.transform = 'none'; // reset centered styles if any
      });

      window.addEventListener('mouseup', () => {
        if (activeItem) {
          activeItem.style.zIndex = '';
          activeItem = null;
        }
      });
    }


    // --- 2. MOBILE: Swipe Notifications ---
    const mobileVisual = element.querySelector('#visual-mobile');
    if (mobileVisual) {
      mobileVisual.innerHTML = `
        <div class="absolute inset-x-8 inset-y-4 bg-slate-200 dark:bg-slate-800 rounded-[2rem] border-4 border-slate-300 dark:border-slate-600 overflow-hidden">
          <div class="absolute top-0 inset-x-0 h-4 bg-slate-300 dark:bg-slate-700 z-10 mx-auto w-1/2 rounded-b-xl"></div>
          <div class="pt-8 px-2 space-y-2">
            <!-- Notif 1 -->
            <div id="notif-1" class="bg-white dark:bg-slate-700 p-2 rounded-lg shadow-sm text-[10px] transform transition-transform cursor-pointer select-none active:scale-95 hover:bg-indigo-50 dark:hover:bg-slate-600 relative overflow-hidden group/notif">
               <div class="absolute right-0 top-0 bottom-0 w-8 bg-red-500 flex items-center justify-center text-white transform translate-x-full group-hover/notif:translate-x-0 transition-transform">×</div>
               <div class="flex justify-between mb-1"><span class="font-bold">Pago Recibido</span> <span class="text-xs text-green-500">+$500</span></div>
               <div class="h-1 bg-slate-200 dark:bg-slate-500 rounded w-full"></div>
            </div>
            <!-- Notif 2 -->
            <div id="notif-2" class="bg-white dark:bg-slate-700 p-2 rounded-lg shadow-sm text-[10px] transform transition-transform cursor-pointer select-none active:scale-95 hover:bg-indigo-50 dark:hover:bg-slate-600 delay-100">
               <div class="flex justify-between mb-1"><span class="font-bold">Nuevo Mensaje</span></div>
               <div class="h-1 bg-slate-200 dark:bg-slate-500 rounded w-3/4"></div>
            </div>
          </div>
          <!-- FAB -->
          <div class="absolute bottom-4 right-4 w-8 h-8 bg-pink-500 rounded-full shadow-lg hover:scale-110 transition-transform cursor-pointer flex items-center justify-center text-white">+</div>
        </div>
      `;

      ['notif-1', 'notif-2'].forEach(id => {
        const el = mobileVisual.querySelector('#' + id);
        if (el) {
          el.addEventListener('click', () => {
            el.style.transform = 'translateX(120%)';
            setTimeout(() => {
              el.style.display = 'none';
              // Reset after 2s
              setTimeout(() => {
                el.style.display = 'block';
                setTimeout(() => el.style.transform = 'translateX(0)', 50);
              }, 2000);
            }, 300);
          });
        }
      });
    }


    // --- 3. BACKEND: Server Load Heatmap ---
    const backendVisual = element.querySelector('#visual-backend');
    if (backendVisual) {
      // Create grid of lights
      let lightsHtml = '';
      for (let i = 0; i < 32; i++) {
        lightsHtml += `<div class="server-node w-3 h-3 bg-green-500/50 rounded-full transition-colors duration-500"></div>`;
      }

      backendVisual.innerHTML = `
        <div class="grid grid-cols-8 gap-2 p-6 justify-center items-center h-full bg-black/90 rounded-lg border border-slate-700">
           ${lightsHtml}
        </div>
        <div class="absolute bottom-2 left-0 right-0 text-center">
          <span class="text-[10px] font-mono text-green-400 transition-colors" id="server-status">SYSTEM NORMAL</span>
        </div>
      `;

      const nodes = backendVisual.querySelectorAll('.server-node');
      const statusText = backendVisual.querySelector('#server-status');

      backendVisual.addEventListener('mousemove', (e) => {
        // Find node closest to mouse
        const rect = backendVisual.getBoundingClientRect();
        const mx = e.clientX;
        const my = e.clientY;

        statusText.innerText = "HIGH LOAD";
        statusText.classList.replace('text-green-400', 'text-red-400');

        nodes.forEach(node => {
          const box = node.getBoundingClientRect();
          const cx = box.left + box.width / 2;
          const cy = box.top + box.height / 2;
          const dist = Math.hypot(mx - cx, my - cy);

          if (dist < 50) {
            node.classList.remove('bg-green-500/50', 'duration-500');
            node.classList.add('bg-red-500', 'duration-75'); // Instant red
          } else {
            node.classList.add('bg-green-500/50', 'duration-500');
            node.classList.remove('bg-red-500', 'duration-75');
          }
        });
      });

      backendVisual.addEventListener('mouseleave', () => {
        statusText.innerText = "SYSTEM NORMAL";
        statusText.classList.replace('text-red-400', 'text-green-400');
        nodes.forEach(node => {
          node.classList.add('bg-green-500/50', 'duration-500');
          node.classList.remove('bg-red-500', 'duration-75');
        });
      });
    }


    // --- 4. AUTO: Magnetic Connector ---
    const autoVisual = element.querySelector('#visual-auto');
    if (autoVisual) {
      autoVisual.innerHTML = `
         <div class="w-full h-full relative group/auto" id="auto-canvas">
            <div class="node absolute w-4 h-4 bg-white border-2 border-indigo-500 rounded-full z-10 transition-transform group-hover/auto:scale-125" style="left: 20%; top: 30%" data-x="20" data-y="30"></div>
            <div class="node absolute w-4 h-4 bg-white border-2 border-indigo-500 rounded-full z-10 transition-transform group-hover/auto:scale-125" style="left: 80%; top: 30%" data-x="80" data-y="30"></div>
            <div class="node absolute w-4 h-4 bg-white border-2 border-indigo-500 rounded-full z-10 transition-transform group-hover/auto:scale-125" style="left: 50%; top: 70%" data-x="50" data-y="70"></div>
            
            <svg class="absolute inset-0 w-full h-full pointer-events-none z-0">
               <path id="connector-line" d="" stroke="#6366f1" stroke-width="2" fill="none" stroke-opacity="0.3" />
            </svg>
         </div>
       `;

      const svgPath = autoVisual.querySelector('#connector-line');

      autoVisual.addEventListener('mousemove', (e) => {
        const rect = autoVisual.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const w = rect.width;
        const h = rect.height;

        // Coords of nodes
        const n1 = { x: w * 0.2, y: h * 0.3 };
        const n2 = { x: w * 0.8, y: h * 0.3 };
        const n3 = { x: w * 0.5, y: h * 0.7 };

        const d = `M${n1.x},${n1.y} L${x},${y} L${n2.x},${n2.y} M${x},${y} L${n3.x},${n3.y}`;

        svgPath.setAttribute('d', d);
        svgPath.setAttribute('stroke-opacity', '1');
      });

      autoVisual.addEventListener('mouseleave', () => {
        svgPath.setAttribute('stroke-opacity', '0.3');
        // Reset to triangle
        const rect = autoVisual.getBoundingClientRect();
        const w = rect.width;
        const h = rect.height;
        const n1 = { x: w * 0.2, y: h * 0.3 };
        const n2 = { x: w * 0.8, y: h * 0.3 };
        const n3 = { x: w * 0.5, y: h * 0.7 };

        svgPath.setAttribute('d', `M${n1.x},${n1.y} L${n2.x},${n2.y} L${n3.x},${n3.y} Z`);
      });

      // Trigger initial draw
      setTimeout(() => autoVisual.dispatchEvent(new Event('mouseleave')), 100);
    }

  }, 100);
}
