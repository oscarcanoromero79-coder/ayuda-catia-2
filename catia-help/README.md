# CAD//Soluciones — base de conocimiento CATIA V5 / NX

Esqueleto funcional: buscador difuso + tutoriales en Markdown + video de YouTube embebido.

## Cómo correrlo local

```bash
npm install
npm run dev
```

Abre http://localhost:3000

## Cómo agregar un tutorial nuevo

No necesitas tocar código. Crea un archivo `.mdx` en `content/tutoriales/`, por ejemplo
`content/tutoriales/mi-tutorial.mdx`, con este formato:

```md
---
titulo: "Título de tu tutorial"
resumen: "Una línea que resume el problema y la solución"
software: "catia"        # o "nx"
modulo: "Part Design"
nivel: "principiante"
youtubeId: "ID_DEL_VIDEO_DE_YOUTUBE"   # opcional, deja "" si no hay video
etiquetas: ["radio", "fillet", "otra palabra clave"]
---

## El problema
Descripción del problema...

## La solución
Pasos...
```

El buscador ya lo indexa automáticamente al hacer build — no hay que registrar nada
en ningún otro archivo.

`youtubeId` es la parte de la URL después de `watch?v=`. Ejemplo: en
`https://www.youtube.com/watch?v=dQw4w9WgXcQ`, el id es `dQw4w9WgXcQ`.

## Cómo subirlo a GitHub y desplegarlo en Vercel

1. Crea un repositorio nuevo en GitHub (puede ser privado).
2. Desde esta carpeta:
   ```bash
   git init
   git add .
   git commit -m "Primer commit"
   git branch -M main
   git remote add origin https://github.com/TU-USUARIO/TU-REPO.git
   git push -u origin main
   ```
3. Entra a https://vercel.com, conecta tu cuenta de GitHub y elige "Import" sobre
   ese repositorio.
4. Vercel detecta que es Next.js automáticamente — no necesitas configurar nada más.
   Dale "Deploy".
5. Cada vez que hagas `git push` a `main`, Vercel vuelve a desplegar solo.

Recuerda: si vas a cobrar membresía, el plan gratuito (Hobby) de Vercel no aplica
para uso comercial — necesitas el plan Pro.

## Siguiente paso pendiente (no incluido en este esqueleto)

Gateo de contenido por membresía (login + verificación de pago). Este esqueleto
deja todo el contenido público a propósito, para que valides primero si la
búsqueda y el contenido son útiles antes de invertir tiempo en el login y los pagos.
