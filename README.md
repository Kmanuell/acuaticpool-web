# ACUATICPOOL — Sitio web (React + TypeScript)

Proyectos completos de parques acuáticos, con equipamiento de socios comerciales en China.

**Stack:** React 18, TypeScript, Vite, Tailwind CSS 4, Framer Motion, Lucide React.

## Comandos

```
npm install
npm run dev       # desarrollo en http://localhost:5173
npm run build     # compila a /dist
npm run preview   # prueba la versión compilada
```

## Estructura

```
src/
  config.ts              WhatsApp, correo, redes y datos legales
  data/content.ts        Textos e imágenes de las secciones
  hooks/useScrollVideo   Video que avanza con el scroll
  components/            Navbar, Hero, ScrollVideoSection, StepSection,
                         BentoProject, GlassMarquee, AboutSection,
                         SolutionsSection, VisualBanner, ContactSection,
                         ContactForm, WhatsAppButton, Footer
  assets/img, assets/video
  index.css              Estilos (Tailwind + efectos de agua)
public/                  favicon, robots.txt, sitemap.xml
```

## Animaciones (Framer Motion)

Entrada de la navbar y cambio a glassmorphism al hacer scroll, aparición progresiva de secciones y tarjetas, parallax del portal según el cursor, botones con hover y pulsación, y tres secciones con video controlado por scroll. Con `prefers-reduced-motion` las animaciones de movimiento se desactivan y las secciones de video quedan estáticas. Las olas, los rayos de luz y el marquee son CSS.

## Configurar

Edita `src/config.ts` (número de WhatsApp con código de país y sin signos, por ejemplo `569XXXXXXXX`, correo, Instagram y datos legales). Sin WhatsApp configurado, los botones avisan que falta el dato.

## Publicar en GitHub Pages

```
git init
git add .
git commit -m "Sitio ACUATICPOOL"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/acuaticpool-web.git
git push -u origin main
```

En GitHub: Settings → Pages → Source: **GitHub Actions**. El workflow compila y publica en cada push a `main`. La base es relativa, así que funciona en subcarpetas y en dominio propio. Después, reemplaza `TU-USUARIO` en `public/robots.txt` y `public/sitemap.xml`.

## Pendientes antes de lanzar

- Reemplazar las imágenes de `src/assets/img/` (menos el logotipo) por fotos propias o con licencia; las actuales son de ejemplo y no son proyectos de ACUATICPOOL.
- Confirmar los derechos de los videos de `src/assets/video/`.
- El formulario valida los datos pero no tiene servidor: al enviar abre WhatsApp. Para recibir correos, conectar un servicio (Formspree o un backend).
- Añadir imagen Open Graph y datos legales reales.
