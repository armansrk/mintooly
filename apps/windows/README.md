# ToolkitSmith for Windows

Electron wrapper for [toolkitsmith.com](https://toolkitsmith.com), plus an optional MSIX package for the hosted PWA.

## Files

- `main.js` - Electron main process (window, menu, external links, offline fallback, single-instance lock)
- `preload.js` - minimal preload bridge used by the offline page
- `fallback.html` - offline fallback page with a retry button
- `build/` - app icons (`icon.png` 512px, `icon.ico`) generated from `assets/icon.svg`
- `msix/` - hosted-PWA `appxmanifest.xml` and tile logos for an MSIX option

## Run locally

```bash
cd apps/windows
npm install
npm start
```

The window opens at 1280x820 (minimum 900x600). Same-site links stay in the app window; other `http(s)` links open in the system browser. If the site cannot be reached, an offline page with a retry button is shown.

## Build for Windows

```bash
cd apps/windows
npm ci
npm run dist:win
```

Or build only the unpacked folder:

```bash
npm run pack:win
```

`npm run dist:win` produces, for x64:

- `dist/ToolkitSmith-Setup-1.0.0.exe` - NSIS installer, per-user install, lets the user choose the install directory
- `dist/ToolkitSmith-1.0.0-portable.exe` - portable executable for running without installing
- `dist/win-unpacked/` - unpacked application folder

Icons can be regenerated from the site's SVG with `npm run icons` (needs `sharp` and `png-to-ico`, installed as dev dependencies).

## Install notes

Run `ToolkitSmith-Setup-1.0.0.exe` and follow the wizard. The installer is per-user, so it does not need administrator rights. The portable build can be copied anywhere and run directly.

### SmartScreen warning

The executables are **unsigned**, so Windows SmartScreen may show a warning such as "Windows protected your PC" or "Unknown publisher" when opening the installer or portable build. Choose "More info" → "Run anyway" to continue. Removing this warning requires code signing with a trusted certificate, which is not free: an OV/EV code-signing certificate or a cloud signing service (for example Azure Trusted Signing) is needed. The build config does not sign anything by default.

## CI

`.github/workflows/build-windows.yml` builds the NSIS and portable executables on `windows-latest` (Node 22) for pushes to `apps/windows/**` and manual runs. It uploads both `.exe` files plus `SHA256SUMS.txt`.

## MSIX alternative

`msix/appxmanifest.xml` is a hosted-PWA manifest (`StartPage` = `https://toolkitsmith.com`, identity `ToolkitSmith.PWA`, version `1.0.0.0`) with 44/50/150/310px tile logos in `msix/Assets/`. This is a UWP hosted-web-app package, not an Electron wrapper.

To build it on Windows:

1. Install the Windows SDK (for `makeappx.exe`) or use [PWABuilder](https://www.pwabuilder.com/) to package the site instead.
2. From `apps/windows`:

```powershell
makeappx.exe pack /d msix /p dist\ToolkitSmith.msix /o
```

An MSIX must be signed before Windows will install it (for local testing, a self-signed certificate trusted on the machine works; for distribution, a trusted code-signing certificate is required). On Windows 10 1809+ / Windows 11, Microsoft Edge can also install the PWA directly from `https://toolkitsmith.com` via the address bar's "Install app" button (or Menu → Apps → Install this site as an app). That requires no packaging or signing and gives a Start menu entry and standalone window.
