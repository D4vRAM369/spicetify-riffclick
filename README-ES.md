# RiffClick

**Español** · [English](README.md)

**Clic derecho en una canción de Spotify de escritorio y ábrela en Spotriff.** RiffClick es
una extensión pequeña para [Spicetify](https://spicetify.app/). No necesita clave de API,
un servicio en segundo plano ni una aplicación aparte.

[![Diagrama animado: clic derecho sobre una canción ficticia y apertura de Spotriff en el navegador](assets/riffclick-demo.gif)](assets/riffclick-demo.mp4)

[Ver el MP4](assets/riffclick-demo.mp4) · Demo ilustrativa con canciones ficticias; no es una grabación de Spotify.

## Instalación

1. Instala [Spicetify](https://spicetify.app/docs/getting-started) para Spotify de escritorio.
2. Guarda [`riffclick.js`](riffclick.js) en la carpeta de extensiones:
   - **Linux y macOS:** `~/.config/spicetify/Extensions/`
   - **Windows:** `%APPDATA%\spicetify\Extensions\`
3. Ejecuta:

   ```sh
   spicetify config extensions riffclick.js
   spicetify apply
   ```

Si antes instalaste el prototipo `spotriff-menu.js`, ejecuta
`spicetify config extensions spotriff-menu.js-` antes de aplicar para no duplicar el menú.

## Uso

Haz clic derecho en **una sola canción** y elige **Abrir en Spotriff**. Si el cliente
de escritorio no indica un idioma español (como `es-ES` o `es-419`), la opción se llama
**Open in Spotriff**. El menú no aparece en álbumes, listas, pódcast, archivos locales
o selecciones múltiples.

RiffClick abre Spotriff en tu navegador con el enlace seleccionado. La extensión
**no descarga ni convierte audio**. La descarga, si está disponible, se hace en esa
web y solo debes usarla para audio que tengas derecho a descargar. Al pulsar, Spotriff
recibe el enlace de la canción, pero la extensión no le envía tus credenciales ni cookies de Spotify.

## Desinstalación

```sh
spicetify config extensions riffclick.js-
spicetify apply
```

## Pruebas

`node --test` verifica el idioma, cuándo aparece el menú y la URL de destino, sin cuenta ni conexión.

Sin afiliación con Spotify, Spicetify ni Spotriff.
