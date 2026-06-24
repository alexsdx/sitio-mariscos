# Marisquería La Perla del Golfo — Sitio web

Sitio web estático (HTML + CSS + JavaScript puro, sin frameworks) para un restaurante de
mariscos en **Ciudad Madero, Tamaulipas**. Estilo tradicional mexicano vibrante.

> El contenido (nombre, platillos, precios, fotos, dirección, teléfonos) es de **ejemplo**.
> Reemplázalo por los datos reales antes de publicar.

## Estructura

```
PruebasClaude/
├── index.html          # Página única con todas las secciones
├── css/styles.css      # Estilos, paleta y diseño responsivo
├── js/main.js          # Menú móvil, filtro de menú, galería, formulario, animaciones
├── assets/img/         # Imágenes de ejemplo (SVG): logo, hero, platillos, galería
└── README.md           # Este archivo
```

## Cómo verlo

Solo abre `index.html` en tu navegador (doble clic).

Para una vista más fiel (recomendado, para que el mapa y las fuentes carguen bien),
levanta un servidor local. Con Python instalado, en esta carpeta:

```powershell
python -m http.server 8000
```

Luego abre http://localhost:8000 en el navegador.

## Qué reemplazar con tus datos reales

Todo está en `index.html` salvo los colores (en `css/styles.css`). Busca y cambia:

| Elemento | Dónde |
| --- | --- |
| Nombre "Marisquería La Perla del Golfo" | `index.html` (varias veces) y `css` no lo usa |
| Eslogan y textos de "Nosotros" | sección `#nosotros` en `index.html` |
| Platillos, descripciones y precios | sección `#menu` (tarjetas `.dish`) |
| Dirección y horarios | sección `#ubicacion` |
| Teléfono / WhatsApp `528330000000` | busca `528330000000` y `833 000 0000` en `index.html` y `js/main.js` |
| Correo `contacto@laperladelgolfo.mx` | `index.html` |
| Redes sociales (enlaces `#`) | sección `#contacto` y footer |

### Número de WhatsApp

Aparece como `528330000000` (52 = México, 833 = lada de Tampico/Madero, + número).
Reemplaza por tu número real en formato internacional sin espacios ni signos.
Está en: el botón del hero, la sección de contacto, el botón flotante y `js/main.js`.

### Mapa de Google

En la sección `#ubicacion` hay un `<iframe>`. Para apuntarlo a tu dirección exacta:
busca tu local en Google Maps → **Compartir** → **Insertar un mapa** → copia el `src`
del `<iframe>` y reemplázalo. El botón "Cómo llegar" usa un enlace de búsqueda; cámbialo
por el enlace directo de tu ficha de Google Maps.

## Imágenes

Las imágenes son **placeholders SVG** ligeros (funcionan sin internet). Para usar fotos reales:

1. Coloca tus fotos en `assets/img/` con los **mismos nombres** (p. ej. `gallery-1.svg` →
   puedes usar `gallery-1.jpg` y actualizar la extensión en `index.html`), o
2. Reemplaza las rutas `src="assets/img/..."` en `index.html` por las de tus fotos.

Fotos gratuitas de mariscos (libres para uso comercial): [Unsplash](https://unsplash.com/s/photos/seafood),
[Pexels](https://www.pexels.com/search/seafood/). Comprime las imágenes (ej. [squoosh.app](https://squoosh.app))
para que el sitio cargue rápido, y usa proporciones similares (platillos 16:10, galería 4:3, hero ancho).

## Formulario de reservación

Por defecto **no usa servidor**: al enviar, valida los datos y abre WhatsApp con la
reservación prellenada. Si prefieres recibir las reservaciones por **correo**, conéctalo a
un servicio gratuito:

- **Formspree** (https://formspree.io): crea un formulario, copia tu endpoint y en
  `index.html` cambia la etiqueta `<form id="reservaForm">` por
  `<form action="https://formspree.io/f/TU_ID" method="POST">`. Luego, en `js/main.js`,
  deja que el formulario se envíe normalmente (quita el `e.preventDefault()` / el `window.open`).
- **Netlify Forms**: si publicas en Netlify, añade `netlify` al `<form>`.

## Cómo publicarlo (gratis)

- **Netlify**: arrastra la carpeta a https://app.netlify.com/drop.
- **GitHub Pages**: sube los archivos a un repositorio y actívalo en Settings → Pages.
- **Vercel**: importa el proyecto en https://vercel.com.

## Personalizar colores

Edita las variables al inicio de `css/styles.css` (bloque `:root`): `--rojo`, `--naranja`,
`--amarillo`, `--verde`, `--crema`, etc. Cambiarlas ahí actualiza todo el sitio.
