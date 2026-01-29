import './style.css'
import { setupAnimations } from './components/animations.js'
import { renderHero } from './components/hero.js'
import { renderServices } from './components/services.js'
import { renderProcess } from './components/process.js'
import { renderShowcase } from './components/showcase.js'

// Theme Toggle Logic
const initTheme = () => {
  if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    document.documentElement.classList.add('dark')
  } else {
    document.documentElement.classList.remove('dark')
  }
}
initTheme()

const toggleTheme = () => {
  if (document.documentElement.classList.contains('dark')) {
    document.documentElement.classList.remove('dark')
    localStorage.theme = 'light'
  } else {
    document.documentElement.classList.add('dark')
    localStorage.theme = 'dark'
  }
}

document.querySelector('#app').innerHTML = `
  <header class="fixed top-0 w-full z-50 glass">
    <nav class="container mx-auto px-6 py-4">
      <div class="flex justify-between items-center">
        <!-- Logo -->
        <div class="text-2xl font-bold font-mono tracking-tighter">
          <span class="text-indigo-600 dark:text-primary-neon">&lt;</span><span class="text-slate-900 dark:text-white">Studio</span><span class="text-teal-500 dark:text-accent-neon">/&gt;</span>
        </div>

        <!-- Desktop Menu -->
        <div class="hidden md:flex items-center space-x-8 text-sm font-semibold text-slate-700 dark:text-slate-300">
          <a href="#services" class="hover:text-indigo-600 dark:hover:text-white transition-colors">Servicios</a>
          <a href="#process" class="hover:text-indigo-600 dark:hover:text-white transition-colors">Proceso</a>
          <a href="#showcase" class="hover:text-indigo-600 dark:hover:text-white transition-colors">Portafolio</a>
        </div>

        <!-- Right Side Actions -->
        <div class="flex items-center space-x-4">
          <!-- Theme Button (Always Visible) -->
          <button id="theme-toggle" class="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors border border-slate-200 dark:border-transparent">
            <!-- Moon -->
            <svg class="hidden dark:block w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path></svg>
            <!-- Sun -->
            <svg class="block dark:hidden w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
          </button>

          <!-- CTA (Desktop Only) -->
          <a href="#contact" class="hidden md:block px-5 py-2 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition-all shadow-lg hover:shadow-indigo-500/30">
            Hablemos
          </a>

          <!-- Mobile Menu Button -->
          <button id="mobile-menu-btn" class="md:hidden p-2 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
          </button>
        </div>
      </div>

      <!-- Mobile Menu (Hidden by default) -->
      <div id="mobile-menu" class="hidden md:hidden mt-4 pb-4 border-t border-slate-100 dark:border-slate-800 animate-fade-in-down">
        <div class="flex flex-col space-y-4 pt-4 text-sm font-semibold text-slate-700 dark:text-slate-300">
          <a href="#services" class="hover:text-indigo-600 dark:hover:text-white transition-colors block px-2 py-1 rounded hover:bg-slate-50 dark:hover:bg-slate-800/50">Servicios</a>
          <a href="#process" class="hover:text-indigo-600 dark:hover:text-white transition-colors block px-2 py-1 rounded hover:bg-slate-50 dark:hover:bg-slate-800/50">Proceso</a>
          <a href="#showcase" class="hover:text-indigo-600 dark:hover:text-white transition-colors block px-2 py-1 rounded hover:bg-slate-50 dark:hover:bg-slate-800/50">Portafolio</a>
          <a href="#contact" class="block text-center mt-2 px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg hover:shadow-indigo-500/30">
            Hablemos
          </a>
        </div>
      </div>
    </nav>
  </header>

  <main>
    <div id="hero"></div>
    <div id="services"></div>
    <div id="process"></div>
    <div id="showcase"></div>
  </main>

  <footer class="bg-slate-100 dark:bg-slate-950 py-12 border-t border-slate-200 dark:border-slate-800 transition-colors duration-300">
    <div class="container mx-auto px-6 text-center">
      <h2 class="text-3xl font-bold mb-6 text-slate-900 dark:text-white" id="contact">¿Listo para escalar?</h2>
      <button class="px-8 py-3 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold hover:opacity-90 transition-opacity">
        Iniciar Proyecto
      </button>
      <p class="mt-8 text-slate-500 text-sm">© 2026 Software Studio. Todos los derechos reservados.</p>
    </div>
  </footer>
`

// Attach Toggle Listener
document.getElementById('theme-toggle').addEventListener('click', toggleTheme)

// Attach Mobile Menu Listener
const mobileMenuBtn = document.getElementById('mobile-menu-btn')
const mobileMenu = document.getElementById('mobile-menu')

mobileMenuBtn.addEventListener('click', () => {
  mobileMenu.classList.toggle('hidden')
})

// Inject content
renderHero(document.querySelector('#hero'))
renderServices(document.querySelector('#services'))
renderProcess(document.querySelector('#process'))
renderShowcase(document.querySelector('#showcase'))

// Start animations
setupAnimations()
