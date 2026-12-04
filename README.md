# Para María

Carta de cumpleaños interactiva hecha con HTML, CSS y JavaScript. Las ilustraciones, las texturas, las fuentes y la música se sirven desde `assets/`.

## Ver la carta en Windows

Con Python 3 instalado, ejecutá esto en PowerShell. El servidor queda abierto mientras esa ventana siga activa.

```powershell
Set-Location -LiteralPath 'C:\Users\carlo\Desktop\Cumple-Maria'
py -m http.server 8000 --bind 127.0.0.1
```

En otra ventana de PowerShell, abrí el enlace en el navegador predeterminado.

```powershell
Start-Process 'http://127.0.0.1:8000/'
```

El sobre también se puede abrir con Tab y Enter. Al tocar el sello se intenta reproducir `assets/music/friends.mp3` en bucle, con un volumen inicial del 25 % donde el navegador lo admite. El botón musical de la esquina superior derecha permite pausar, reanudar o volver a intentar la reproducción. Volver al sobre conserva el estado de la música y su posición. Si el archivo falta, la carta se puede leer completa.

## Publicar en GitHub Pages con autorización

El MP3 está excluido en `.gitignore` mientras se confirma la autorización para distribuirlo. Cuando tengas esa autorización, quitá la línea `/assets/music/friends.mp3` de `.gitignore` antes de subir el archivo.

La configuración está preparada para el repositorio `Carlitos0111/cumple-maria`. Los metadatos de WhatsApp apuntan a la dirección prevista de GitHub Pages y a `assets/compartir.png`, una imagen del sobre cerrado.

1. Después de confirmar la publicación pública, en **Settings → Pages**, elegí **Deploy from a branch**, seleccioná `main` y **/ (root)**. El archivo `.nojekyll` permite servir el sitio estático directamente.
2. Cuando Pages termine el despliegue, abrí la dirección publicada, comprobá que carguen los recursos y verificá la vista previa de WhatsApp con ese enlace.

Las etiquetas `noindex` y `nofollow` desalientan la indexación. Cualquier persona con acceso a la URL pública podrá leer la carta.

## Tipografías

Cormorant Garamond y Dancing Script se incluyen localmente bajo la SIL Open Font License. Los textos de licencia están en `assets/fonts/`.
