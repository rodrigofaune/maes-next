# MAES Ingeniería - Next.js Website

Sitio web moderno para MAES Ingeniería construido con Next.js 14, TypeScript y Tailwind CSS.

## Características

- ⚡ Next.js 14 con App Router
- 🎨 Tailwind CSS v4 para estilos
- 📝 TypeScript para type safety
- 🎭 Framer Motion para animaciones
- 📧 Resend para envío de emails
- ♿ Componentes accesibles con Radix UI
- 📱 Diseño responsive
- 🎥 Video backgrounds y modales

## Requisitos Previos

- Node.js 18+
- npm o yarn
- Cuenta de Resend (para el formulario de contacto)

## Instalación

1. Clona el repositorio o navega al directorio del proyecto:
```bash
cd maes-nextjs
```

2. Las dependencias ya están instaladas. Si necesitas reinstalar:
```bash
npm install
```

3. Crea un archivo `.env.local` con tu API key de Resend:
```env
RESEND_API_KEY=re_tu_api_key_aqui
```

Para obtener una API key:
- Regístrate en https://resend.com
- Ve a API Keys y crea una nueva key
- Copia y pega la key en tu archivo `.env.local`

4. Inicia el servidor de desarrollo:
```bash
npm run dev
```

5. Abre [http://localhost:3000](http://localhost:3000) en tu navegador

## Estructura del Proyecto

```
maes-nextjs/
├── src/
│   ├── app/                      # App Router
│   │   ├── api/contact/         # API endpoint para contacto
│   │   ├── layout.tsx           # Layout principal
│   │   ├── page.tsx             # Página principal
│   │   └── globals.css          # Estilos globales
│   ├── components/
│   │   ├── layout/              # Header, Footer
│   │   ├── sections/            # Secciones de la página
│   │   ├── ui/                  # Componentes UI reutilizables
│   │   └── shared/              # Componentes compartidos
│   ├── hooks/                   # Custom React hooks
│   ├── lib/                     # Utilidades y constantes
│   └── types/                   # Type definitions
├── public/
│   ├── images/                  # Imágenes
│   └── videos/                  # Videos
└── ...config files
```

## Componentes Principales

### Secciones

- **HeroSection**: Banner principal con video de fondo
- **FeaturesSection**: Cards de Misión, Visión, Valores con efecto flip
- **ServicesSection**: Tabs con los 3 servicios principales
- **AboutSection**: Información de la empresa con video modal
- **ContactSection**: Formulario de contacto y mapa de Google

### UI Components

- **FlipCard**: Card con animación 3D flip en hover
- **VideoModal**: Modal para reproducir videos
- **ContactForm**: Formulario con validación y envío de emails

### Hooks

- **useScrollSpy**: Detecta la sección visible en el viewport
- **useSmoothScroll**: Smooth scroll a secciones
- **useMediaQuery**: Detecta breakpoints responsive

## Scripts Disponibles

```bash
# Desarrollo
npm run dev

# Build para producción
npm run build

# Iniciar servidor de producción
npm start

# Lint
npm run lint
```

## Configuración de Resend

El formulario de contacto usa Resend para enviar emails. Para configurarlo:

1. Regístrate en https://resend.com
2. Obtén tu API key
3. Agrégala a `.env.local`
4. (Opcional) Para producción, verifica tu dominio en Resend

**Nota**: En desarrollo, Resend usa `onboarding@resend.dev` como remitente. En producción, deberás usar tu dominio verificado.

## Deployment

### Vercel (Recomendado)

1. Push tu código a GitHub
2. Importa el proyecto en [Vercel](https://vercel.com)
3. Agrega la variable de entorno `RESEND_API_KEY`
4. Deploy!

### Otras Plataformas

El proyecto puede desplegarse en cualquier plataforma que soporte Next.js:
- Netlify
- AWS Amplify
- Railway
- Render

Asegúrate de configurar las variables de entorno en cada plataforma.

## Personalización

### Colores de Marca

Los colores están definidos en `src/app/globals.css`:

```css
--color-primary: #f5a425;    /* Naranja MAES */
--color-secondary: #162239;  /* Azul oscuro */
--color-accent: #33ccff;     /* Azul claro */
```

### Contenido

Todo el contenido está centralizado en `src/lib/constants.ts`. Edita este archivo para actualizar:
- Textos de las secciones
- Información de contacto
- Items de navegación
- Servicios

### Fuentes

El proyecto usa Montserrat de Google Fonts, configurada en `src/app/layout.tsx`.

## Performance

Optimizaciones implementadas:

- ✅ Imágenes optimizadas con `next/image`
- ✅ Fuentes optimizadas con `next/font`
- ✅ Code splitting automático
- ✅ CSS minificado con Tailwind JIT
- ✅ Lazy loading de componentes

## Soporte de Navegadores

- Chrome (último)
- Firefox (último)
- Safari (último)
- Edge (último)

## Licencia

© 2025 MAES Ingeniería. Todos los derechos reservados.

## Contacto

Para más información sobre MAES Ingeniería:
- Email: maes.electricidad@gmail.com
- Dirección: Viana 837, LOCAL 2, Viña del Mar, Valparaíso, Chile
