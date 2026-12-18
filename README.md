# OFLIM

**Black & white film simulation and darkroom for macOS, Windows, Linux and the web.**

<p align="center">
  <img width="1360" height="900" alt="OFLIM 2.0 with the Kodak 400 TX preset" src="docs/screenshot.png" />
</p>

OFLIM turns colour photos into black & white film. Pick one of 19 film stocks, choose a format, a colour filter, density and push/pull, and export a full-resolution master. Everything renders live on the GPU (WebGL 2), so changes appear instantly, even on large files.

---

## Web version

**[oflim.zinchuk.dev](https://oflim.zinchuk.dev)** runs the same app in the browser, on a computer or a phone. Photos never leave the device.

It is a PWA, so you can install it as an app:

- **iPhone / iPad (Safari):** Share → **Add to Home Screen**.
- **Android (Chrome):** menu → **Install app**.
- **Desktop (Chrome, Edge):** the install icon in the address bar.

After the first visit it also works offline.

## Download

Builds are on the [Releases](https://github.com/dlxarl/oflim/releases) page:

| Platform | File |
| --- | --- |
| macOS, Apple Silicon | `OFLIM-<version>-macos-arm64.zip` |
| macOS, Intel | `OFLIM-<version>-macos-x64.zip` |
| Windows x64 | `OFLIM-<version>-windows-x64.zip` |
| Linux x64 | `OFLIM-<version>-linux-x64.tar.gz` |

Each release also includes `SHA256SUMS.txt`. To check a download:

```bash
shasum -a 256 -c SHA256SUMS.txt --ignore-missing
```

**macOS:** the app is not notarized. If macOS says it is damaged after unzipping, run this once:

```bash
xattr -dr com.apple.quarantine OFLIM.app
```

---

## Features

- **19 film stocks**, each with its own tone curve, colour response, highlight halation, diffusion and grain.
- **Film formats 135, 120 and 4×5.** Each format has its own grain size and character for every film.
- **Colour filters:** red, orange, yellow, green, aqua, blue, purple, magenta.
- **Density and push/pull** in ⅓-stop steps.
- **Live preview** at up to 2048 px, plus **full-resolution export**.
- **Split view** and **hold Space to compare** with the original.
- **Undo / redo** for every change.
- **Zoom and pan** with the trackpad (pinch, two-finger scroll), the mouse or the zoom panel.
- **Light and dark theme** that follows the system.
- **Phone and tablet layout** with touch gestures, in the web version.

## Using OFLIM

1. Open a photo: drag it into the window, click **Choose file** or press `O`.
2. Pick a film in the strip above the console. The mouse wheel scrolls the strip, and `[` / `]` step through it.
3. Click **Colour Filter**, **Film Size**, **Density** or **Pull/Push**. The console turns into a scale:
   - click a value;
   - or use `←` / `→`, the mouse wheel or a trackpad swipe;
   - close it with `Esc`, `Enter`, **Done** or a click outside.

   You can also change a value without opening its scale: hover over the control and scroll.
4. **Advanced** opens the tone curve, grain and negative details.
5. Press **Export** (`S`) to save the full-resolution master.

### On a phone or tablet

- **Choose file** opens your photo library or the camera.
- Swipe the film strip to pick a film. Tap a control to open its scale, then swipe or tap a value.
- **Pinch** to zoom, drag to pan, **double tap** to zoom in or back to fit.
- **Press and hold** the photo to see the original.
- **Export** opens the share sheet, so you can save the result to Photos.

## Film stocks

| Code | Film | ISO | Year |
| --- | --- | --- | --- |
| AX4 | Agfa APX 4OO | 400 | 1991 |
| FN4 | Fujifilm NEOPAN 4OO | 400 | 1988 |
| FP3 | Fujifilm FP-3OOOB | 3000 | expired |
| IH5 | Ilford HP5 | 400 | 1976 |
| KTX | Kodak 4OO TX | 400 | 2003, expired |
| LLG | Lomo Lady Grey | 400 | 2012 |
| LS1 | Lucky SHD 1OO | 100 | 2008 |
| O15 | ORWO NP15 | 25 | expired |
| PA8 | Paterson Acupan 8OO | 800 | 1998, expired |
| SG3 | Shanghai GP3 1OO | 100 | 1958 |
| TP4 | Tura 4OO | 400 | 1998, expired |
| AL1 | Aiko Lightpan SS 1OO | 100 | 1990, expired |
| KP4 | Konica Motto Mini Pan 4OO | 400 | 1999, expired |
| FSP | Fujifilm Super Presto 16OO | 1600 | 2010, expired |
| AC5 | Adox CHS 5O PET | 50 | 2014, expired |
| F1P | Friendship 1OO Pan Film | 100 | 1988, expired |
| FNS | Fujifilm Neopan SS | 100 | 1966, expired |
| K17 | Konica Infrared 75O | 750 | 2002, expired |
| AP1 | Agfapan 1OOO Pro | 1000 | 1971, expired |

## Keyboard shortcuts

| Keys | Action |
| --- | --- |
| `O` / `Cmd+O` | Open a photo |
| `S` / `Cmd+S` | Export the full-resolution master |
| `Cmd+Z` | Undo |
| `Cmd+Shift+Z` / `Cmd+Y` | Redo |
| `Space` (hold) | Show the original |
| `C` | Split view |
| `[` / `]` | Previous / next film |
| `1` / `2` / `3` | Film format 135 / 120 / 4×5 |
| `Tab` / `\` | Advanced settings |
| `Cmd+` `+` / `−` | Zoom in / out |
| `0` | Fit to window |
| `R` / `Cmd+R` | Reset adjustments |
| `←` / `→` | Step the open scale |
| `Esc` | Close the scale or Advanced |

On Windows and Linux use `Ctrl` instead of `Cmd`. Shortcuts work in any keyboard layout, including Ukrainian.

---

## How it works

Every film stock in `engine/presets.js` has a process definition:

- **Base controls:** contrast, highlights, shadows, texture.
- **Tone curve:** 5 points, interpolated with a cubic spline.
- **Colour mix:** how bright each of 8 hues becomes in black & white.
- **Physical film:** highlight halation (threshold, blur, intensity, blend mode Lighten / Soft Light / Addition) and gelatin diffusion.
- **Grain** for each format: size, intensity and response in shadows, midtones and highlights, and softness.

The shader in `engine/processor.js` runs these steps in order:

1. colour filter and colour mix
2. exposure (density, push/pull)
3. texture and base controls
4. tone curve
5. halation and diffusion
6. grain

The preview and the export use the same shader, so the result is identical.

## Development

Requires [Node.js](https://nodejs.org/) 22 or newer.

```bash
npm install
npm start      # run the app
npm test       # run the tests
```

The web version is the same folder served as static files; nothing is built. To try it locally:

```bash
python3 -m http.server 5178
```

Then open http://localhost:5178. The service worker only runs over `https` or on `localhost`; inside Electron it is never registered.

The tests check:

- the film catalogue;
- that the shader matches the uniforms the code sets;
- that grain is repeatable;
- that every script parses;
- that the version shown in the app matches `package.json`;
- that the web manifest, icons and offline cache cover every file the page uses.

### Building

| Command | Output |
| --- | --- |
| `npm run build:mac` | `dist/OFLIM-darwin-arm64/OFLIM.app` |
| `npm run build:mac:x64` | `dist/OFLIM-darwin-x64/OFLIM.app` |
| `npm run build:win` | `dist/OFLIM-win32-x64/` |
| `npm run build:linux` | `dist/OFLIM-linux-x64/` |

The app version comes from `version` in `package.json`.

### CI and releases

The GitHub Actions workflows live in `.github/workflows`:

- **`ci.yml`** runs the tests on every push. Pull requests into `main` are also built for all four platforms.
- **`build.yml`** builds macOS arm64, macOS x64, Windows x64 and Linux x64, with a SHA-256 for each archive.
- **`release.yml`** runs when a pull request is merged into `main`, or by hand. It:
  1. takes the merge commit and checks that GitHub shows it as Verified;
  2. if the tag `v<version>` does not exist yet, tests and builds that commit;
  3. writes `SHA256SUMS.txt`, tags the commit and opens a **draft** release.

  To release a new version, raise `version` in `package.json` and merge. Publish the draft by hand.

### Project structure

```
├── main.js            Electron main process: window, menu, file dialogs
├── preload.js         Safe bridge between the window and the main process
├── renderer.js        App logic: state, history, presets, rendering, export
├── index.html         Layout
├── style.css          Design, themes, phone and tablet layouts
├── manifest.webmanifest  Web app manifest (PWA)
├── sw.js              Service worker: offline cache for the web version
├── favicon.ico        Browser tab icon
├── engine/
│   ├── presets.js     Film stocks, formats, colour filters, tone curves
│   └── processor.js   WebGL 2 renderer and grain
├── ui/
│   ├── console.js     Bottom console, value scales, readouts
│   ├── components.js  Film strip and filter swatches
│   ├── shortcuts.js   Keyboard shortcuts
│   ├── theme.js       Light / dark theme
│   ├── telemetry.js   Photo details
│   ├── platform.js    OS detection
│   └── pwa.js         Web only: service worker and "Open with OFLIM"
├── tests/             node --test suites
├── assets/            Icons and fonts; assets/pwa holds the web app icons
├── build/             Icons for packaging
├── docs/              README images
└── .github/workflows  CI and releases
```

## License

MIT
