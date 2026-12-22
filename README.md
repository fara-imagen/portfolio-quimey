# Portfolio de Quimey Munilla

Sitio de una página, en español e inglés. HTML, CSS y JavaScript puros, sin nada que compilar.

## Qué hay

| Archivo | Para qué |
|---|---|
| `index.html` | La página: textos, datos para Google (JSON-LD) y tarjeta al compartir (Open Graph) |
| `assets/estilos.css` | Colores, tipografía y diseño |
| `assets/main.js` | Animaciones, fichas de trabajos y textos en inglés |
| `assets/img/`, `assets/fonts/` | Imágenes y tipografía |
| `og-image.jpg` | Imagen que aparece al compartir el link |
| `404.html` | Página de error |
| `robots.txt`, `sitemap.xml`, `llms.txt` | Buscadores y asistentes de IA |
| `netlify.toml` | Seguridad y caché en Netlify |

## Antes de publicar: poner el dominio

La dirección final todavía no está definida. En su lugar figura `https://dominio-pendiente.example`.
Buscar y reemplazar ese texto en `index.html`, `robots.txt`, `sitemap.xml` y `llms.txt`.

Después de publicar: verificar el dominio en Google Search Console y enviar `sitemap.xml`.

## Para editar

- Los textos en español están en `index.html` y los de inglés en `assets/main.js`, en el bloque `EN`. Si cambia uno, cambiar el otro.
- Al cambiar el contenido, actualizar la fecha `lastmod` de `sitemap.xml`.

## Para verlo en la compu

Abrir `index.html` con doble clic muestra la página, pero sin el efecto gelatina de las imágenes, que el navegador bloquea en archivos sueltos. Para verla completa:

```
npx serve .
```
