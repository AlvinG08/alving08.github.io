# armestlinks.com.ar

Página personal de Juan Pablo Armesto, con estilo de terminal.

- `index.html`: contenido (enlaces, bio, skills)
- `css/style.css`: diseño (colores en `:root` y `[data-theme="light"]`)
- `js/main.js`: traducciones ES/EN, modo claro/oscuro y animaciones

Para probar en tu Mac: `python3 -m http.server 8080` y abrir http://localhost:8080

## Seguridad y privacidad
- Política de seguridad (CSP) en `index.html`: solo se cargan archivos propios del sitio, sin scripts inline ni terceros.
- `js/boot.js`: aplica tema e idioma antes de pintar la página (va como archivo para respetar la CSP).
- Fuente JetBrains Mono guardada en `fonts/` (licencia SIL OFL en `fonts/OFL.txt`), sin Google Fonts.
- El email se arma con JavaScript (`data-u` + `data-d`) para que no lo lean los bots de spam.

## Caché
Cloudflare guarda CSS y JS hasta 4 horas. Al cambiar `css/` o `js/`, subir el número `?v=...` en `index.html` y `404.html` para que los visitantes reciban la versión nueva al instante.
