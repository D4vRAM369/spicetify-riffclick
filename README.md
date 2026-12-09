# RiffClick

[Español](README-ES.md) · **English**

**Right-click a track in Spotify Desktop and open it in Spotriff.** RiffClick is a small
[Spicetify](https://spicetify.app/) extension. No API key, background service or separate app is required.

[![Animated diagram: right-click a fictional track, then open Spotriff in the browser](assets/riffclick-demo.gif)](assets/riffclick-demo.mp4)

[Watch the MP4](assets/riffclick-demo.mp4) · Illustrative demo with fictional tracks; not a recording of Spotify.

## Install

1. Install [Spicetify](https://spicetify.app/docs/getting-started) for Spotify Desktop.
2. Save [`riffclick.js`](riffclick.js) in the Spicetify extensions folder:
   - **Linux/macOS:** `~/.config/spicetify/Extensions/`
   - **Windows:** `%APPDATA%\spicetify\Extensions\`
3. Run:

   ```sh
   spicetify config extensions riffclick.js
   spicetify apply
   ```

If you previously installed the standalone `spotriff-menu.js` prototype, run
`spicetify config extensions spotriff-menu.js-` before applying to avoid duplicate menu entries.

## Use

Right-click **one track** and select **Open in Spotriff**. If the desktop client reports a
Spanish language setting (for example `es-ES` or `es-419`), the label is **Abrir en Spotriff**.
All other languages use English. The menu is not shown for albums, playlists, podcasts,
local files or multiple selected tracks.

RiffClick opens the selected track URL on Spotriff in your browser. The extension **does
not download or convert audio**. Any download happens on the external website and should
only be used for audio you have permission to download. No Spotify credentials or cookies
are sent by the extension; Spotriff receives the chosen track URL when you click.

## Remove

```sh
spicetify config extensions riffclick.js-
spicetify apply
```

## Test

`node --test` runs the locale, menu visibility and destination URL tests. No account or network is required.

Not affiliated with Spotify, Spicetify or Spotriff.
