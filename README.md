# Psicopedagogía - Landing Page

Landing page profesional para una Licenciada en Psicopedagogía, desarrollada con React, TypeScript, Vite y Tailwind CSS.

## 🚀 Características

### Secciones de la Landing Page

1. **Hero Section** - Presentación impactante con llamada a la acción
2. **Sobre Mí** - Información profesional y especialidades
3. **Servicios** - 6 servicios principales con iconos:
   - Evaluación Psicopedagógica
   - Intervención y Tratamiento
   - Orientación Vocacional
   - Asesoría Familiar
   - Técnicas de Estudio
   - Terapia de Aprendizaje
4. **Metodología** - Proceso de trabajo en 4 pasos
5. **Testimonios** - Opiniones de familias
6. **Contacto** - Formulario e información de contacto
7. **Footer** - Links y copyright

### Características Técnicas

- ✅ **Diseño Responsive** - Optimizado para móviles, tablets y desktop
- ✅ **Navegación Suave** - Scroll suave entre secciones
- ✅ **Header Fijo** - Navegación que cambia al hacer scroll
- ✅ **Paleta de Colores** - Gradientes púrpura/rosa/azul
- ✅ **Animaciones** - Transiciones suaves en hover y Animate.css para entrada
- ✅ **Formulario de Contacto** - Listo para integrar backend
- ✅ **SEO Optimizado** - Meta tags y semántica HTML
- ✅ **Iconos Profesionales** - React Icons en lugar de emojis

## 🎨 Tecnologías

- **React** 19.1.1 - Biblioteca de UI
- **TypeScript** 5.9.3 - Tipado estático
- **Vite** 7.1.7 - Build tool y dev server
- **Tailwind CSS** 3.4.18 - Framework de CSS utility-first
- **PostCSS** 8.5.6 - Procesador de CSS
- **Autoprefixer** 10.4.21 - Auto-prefijos CSS
- **React Icons** 5.5.0 - Biblioteca de iconos profesionales
- **Animate.css** 4.1.1 - Librería de animaciones CSS

## 📦 Instalación

```bash
npm install
```

## 🛠️ Desarrollo

Inicia el servidor de desarrollo:

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`

## 🏗️ Build

Construye la aplicación para producción:

```bash
npm run build
```

## 👀 Preview

Previsualiza el build de producción:

```bash
npm run preview
```

## 📁 Estructura del Proyecto

```
psicopedagoga/
├── public/              # Archivos estáticos
├── src/
│   ├── App.tsx         # Componente principal con toda la landing
│   ├── main.tsx        # Punto de entrada
│   └── index.css       # Estilos globales con Tailwind
├── index.html          # HTML principal
├── package.json        # Dependencias
├── tailwind.config.js  # Configuración de Tailwind
├── postcss.config.js   # Configuración de PostCSS
└── vite.config.ts      # Configuración de Vite
```

## 🎨 Personalización

### Colores

Los colores principales se pueden modificar en `src/App.tsx`:

- **Purple**: `purple-600`, `purple-500`, etc.
- **Pink**: `pink-500`
- **Blue**: `blue-500`

### Contenido

Edita el contenido directamente en `src/App.tsx`:

- Información personal
- Servicios
- Testimonios
- Datos de contacto
- Método de trabajo

### Animaciones

El proyecto usa Animate.css para las animaciones de entrada:

- **fadeIn** - Aparece suavemente
- **fadeInDown** - Aparece desde arriba
- **fadeInUp** - Aparece desde abajo
- **fadeInLeft** - Aparece desde la izquierda
- **fadeInRight** - Aparece desde la derecha

Clases disponibles: `animate__animated animate__[tipo]`

Documentación: https://animate.style/

### Formulario de Contacto

Para integrar el formulario, puedes usar:

- **EmailJS** - Para envío de emails
- **FormSpree** - Servicio de formularios
- **API Backend** - Tu propia API

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🔧 Scripts Disponibles

- `npm run dev` - Inicia servidor de desarrollo
- `npm run build` - Construye para producción
- `npm run preview` - Previsualiza build de producción
- `npm run lint` - Ejecuta ESLint

## 📝 Notas

- El proyecto usa React 19 con las últimas features
- Tailwind CSS está configurado y funcionando
- El diseño es completamente responsive
- Listo para producción

## 📄 Licencia

Este proyecto es de uso personal/profesional.

---

**Desarrollado con ❤️ para profesionales de la psicopedagogía**
