# Corazón Verde

Sitio web para **Corazón Verde**, un emprendimiento de pollos de campo criados de forma natural. Proyecto freelance para un cliente real.

🔗 **Sitio:** https://corazonverde.vercel.app

## Qué resuelve

El emprendimiento vende por WhatsApp y necesitaba un lugar donde mostrar cómo cría sus pollos y que los clientes puedan escribirle con un clic. El sitio presenta la marca, sus valores y la producción, y lleva cada visita a una conversación de WhatsApp con el mensaje del pedido ya escrito.

## Funcionalidades

- **Hero** con imágenes que rotan solas y controles para cambiarlas.
- **Pilares** (bienestar animal, alimentación, compromiso ambiental) en tarjetas que se expanden para mostrar el detalle.
- **Galería** de la producción con lightbox para ver cada foto en grande y navegar entre ellas.
- **Recetas**: carrusel paginado de videos de YouTube con recetas de pollo, que avanza solo.
- **Contacto por WhatsApp**: botón principal y botón flotante, con el mensaje inicial ya cargado.
- **Responsive**, con menú desplegable en mobile.

## Stack

- [Next.js 16](https://nextjs.org) (App Router) · React 19 · TypeScript
- Tailwind CSS 4
- lucide-react (íconos)
- Vercel Analytics
- Deploy en Vercel

## Cómo correrlo

```bash
npm install
npm run dev
```

Abrí http://localhost:3000.

Para generar la versión de producción:

```bash
npm run build
npm start
```

## Estructura

```
app/
  layout.tsx    # metadatos, fuentes (Playfair Display y Lato) y analítica
  page.tsx      # página completa: secciones, datos de galería/recetas y estado de los carruseles
  globals.css   # Tailwind y variables de tema
public/         # logo e imágenes del hero
```

## Autor

Desarrollado por [Arturo Grottoli](https://arturogrottoli.com).
