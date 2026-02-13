# Evolución Digital Dev - Studio de Ingeniería de Software Corporativa

## Descripción

Evolución Digital Dev es una aplicación web estática que representa el sitio web de un estudio especializado en ingeniería de software corporativa. La página presenta servicios profesionales de desarrollo de software, diseño de sistemas y soluciones tecnológicas para empresas.

El sitio incluye secciones como:
- **Hero**: Presentación principal del estudio
- **Servicios**: Lista de servicios ofrecidos
- **Proceso**: Metodología de trabajo
- **Showcase**: Portafolio de proyectos
- **Animaciones**: Efectos visuales interactivos

## Tecnologías Utilizadas

- **Vite**: Herramienta de construcción rápida para desarrollo web
- **Tailwind CSS**: Framework CSS utilitario para estilos
- **JavaScript (ES6+)**: Lenguaje de programación principal
- **HTML5**: Estructura semántica del sitio

## Instalación

1. Clona el repositorio:
   ```bash
   git clone https://github.com/jeorgegova/evolucionDigital.git
   cd evolucionDigital
   ```

2. Instala las dependencias:
   ```bash
   npm install
   ```

3. Inicia el servidor de desarrollo:
   ```bash
   npm run dev
   ```

4. Abre tu navegador en `http://localhost:5173` (puerto por defecto de Vite)

## Scripts Disponibles

- `npm run dev`: Inicia el servidor de desarrollo
- `npm run build`: Construye la aplicación para producción
- `npm run preview`: Previsualiza la build de producción

## Estructura del Proyecto

```
evolucionDigital/
├── public/                 # Archivos estáticos
│   └── vite.svg           # Icono de Vite
├── src/                   # Código fuente
│   ├── assets/            # Recursos adicionales
│   ├── components/        # Componentes de la aplicación
│   │   ├── animations.js  # Animaciones y efectos
│   │   ├── hero.js        # Sección principal
│   │   ├── process.js     # Sección de proceso
│   │   ├── services.js    # Sección de servicios
│   │   └── showcase.js    # Sección de portafolio
│   ├── counter.js         # Lógica de contador
│   ├── main.js            # Punto de entrada principal
│   └── style.css          # Estilos globales
├── index.html             # HTML principal
├── package.json           # Configuración de dependencias
├── tailwind.config.js     # Configuración de Tailwind CSS
├── postcss.config.js      # Configuración de PostCSS
└── .gitignore             # Archivos ignorados por Git
```

## Despliegue

Para desplegar en producción:

1. Construye la aplicación:
   ```bash
   npm run build
   ```

2. Los archivos listos para producción estarán en la carpeta `dist/`

3. Sube el contenido de `dist/` a tu proveedor de hosting estático (GitHub Pages, Netlify, Vercel, etc.)

## Contribución

Si deseas contribuir al proyecto:

1. Haz un fork del repositorio
2. Crea una rama para tu feature (`git checkout -b feature/nueva-funcionalidad`)
3. Commit tus cambios (`git commit -am 'Agrega nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Abre un Pull Request

## Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## Contacto

Para más información sobre nuestros servicios, visita [evoluciondigital.dev](https://evoluciondigital.dev) o contacta al equipo de desarrollo.