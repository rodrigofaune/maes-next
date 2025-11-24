# 🚀 Quick Start - MAES Next.js

## Inicio Rápido en 3 Pasos

### 1. Configurar Email (Resend)

```bash
# Crear archivo .env.local
echo "RESEND_API_KEY=tu_api_key_aqui" > .env.local
```

**Obtener API Key:**

1. Ve a https://resend.com/signup
2. Crea una cuenta gratis
3. Ve a API Keys → Create API Key
4. Copia la key y pégala en `.env.local`

### 2. Iniciar Servidor de Desarrollo

```bash
cd /Users/rfaune/poc-worksapce/maes-nextjs
npm run dev
```

### 3. Abrir en el Navegador

Abre http://localhost:3000

¡Listo! 🎉

---

## 📱 Probar Funcionalidades

### ✅ Checklist de Testing

- [ ] Video background se reproduce en hero
- [ ] Cards de Misión/Visión/Valores hacen flip al hover
- [ ] Tabs de servicios cambian correctamente
- [ ] Video modal se abre y reproduce
- [ ] Formulario valida campos correctamente
- [ ] Formulario envía email (revisa maes.electricidad@gmail.com)
- [ ] Google Maps se muestra
- [ ] Menú móvil abre/cierra (resize a mobile)
- [ ] Smooth scroll funciona
- [ ] Navegación resalta la sección activa

---

## 🛠️ Comandos Útiles

```bash
# Desarrollo
npm run dev

# Build
npm run build

# Producción local
npm start

# Lint
npm run lint

# Type check
npx tsc --noEmit
```

---

## 🎨 Editar Contenido

Todo el contenido está en un solo archivo:

```bash
# Abrir en editor
code src/lib/constants.ts
```

Cambiar:

- Textos de secciones
- Servicios
- Información de contacto
- Items de navegación

---

## 🚀 Deploy a Vercel (5 minutos)

### Opción 1: Desde el Terminal

```bash
# Instalar Vercel CLI
npm i -g vercel

# Deploy
vercel

# Agregar variable de entorno
vercel env add RESEND_API_KEY

# Deploy a producción
vercel --prod
```

### Opción 2: Desde GitHub

1. Push a GitHub:

```bash
git init
git add .
git commit -m "MAES Next.js site"
git branch -M main
git remote add origin <tu-repo-url>
git push -u origin main
```

2. Ve a https://vercel.com/new
3. Importa tu repositorio
4. Agrega `RESEND_API_KEY` en Environment Variables
5. Click en "Deploy"

---

## ❓ Problemas Comunes

### El video no se ve

→ Revisa que los archivos estén en `public/videos/`

### Formulario no envía

→ Verifica `.env.local` con la API key correcta

### Error de build

→ Ejecuta: `rm -rf .next node_modules && npm install && npm run build`

### Estilos no se aplican

→ Verifica que `globals.css` esté importado en `layout.tsx`

---

## 📚 Recursos

- **Next.js Docs**: https://nextjs.org/docs
- **Tailwind Docs**: https://tailwindcss.com/docs
- **Resend Docs**: https://resend.com/docs
- **Framer Motion**: https://www.framer.com/motion/
- **Radix UI**: https://www.radix-ui.com/

---

## 💡 Tips

### Desarrollo Más Rápido

- Hot reload automático al guardar
- Errors en terminal y browser
- Use TypeScript autocomplete

### Mejores Prácticas

- Commit frecuente
- Test en múltiples navegadores
- Usa `npm run build` antes de deploy
- Mantén `.env.local` privado (en .gitignore)

---

## 🎯 Próximos Pasos

1. [ ] Probar todo localmente
2. [ ] Ajustar contenido si es necesario
3. [ ] Agregar más imágenes de proyectos
4. [ ] Deploy a Vercel
5. [ ] Configurar dominio custom
6. [ ] Agregar analytics

---
