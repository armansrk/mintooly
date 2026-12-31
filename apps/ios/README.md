# ToolkitSmith iOS (Capacitor 7)

A thin Capacitor 7 shell that opens the live ToolkitSmith web app (`https://toolkitsmith.com`) inside a native iOS WebView. There is no separate iOS codebase to maintain: `capacitor.config.json` points the WebView at the production site, and `www/` holds only an offline fallback page.

## What is in this folder

| Path | Purpose |
| --- | --- |
| `capacitor.config.json` | App id `com.toolkitsmith.app`, app name `ToolkitSmith`, `webDir: www`, `server.url: https://toolkitsmith.com` (HTTPS only), iOS background `#ECEFE8`. |
| `www/index.html` | Offline fallback ("ToolkitSmith — You are offline" + Retry). |
| `www/assets/icon.png` | 512×512 PNG rasterized from `assets/icon.svg` (used by the fallback page). |
| `ios/App/` | Generated Xcode project (`App.xcodeproj`, `AppDelegate.swift`, `Info.plist`, `Assets.xcassets`, `Podfile`). |
| `ios/App/App/Assets.xcassets/AppIcon.appiconset/` | Single 1024×1024 `AppIcon-512@2x.png` rasterized from `assets/icon.svg`. |
| `ios/App/App/Assets.xcassets/Splash.imageset/` | 2732×2732 launch images: `#ECEFE8` background with the ToolkitSmith icon centered. |

Icons come from the site's `assets/icon.svg` (indigo→teal rounded square with a key glyph), rasterized with `sharp`. The app icon is rendered full-bleed (square, no alpha) because iOS masks the corners itself and App Store Connect rejects icons with an alpha channel.

## Requirements

- macOS with the current Xcode (and command line tools) to build, sign or archive — this cannot be done on Windows.
- An Apple Developer Program membership (99 USD/year) to distribute: App Store uploads, TestFlight and ad-hoc/TestFlight builds all require signing.
- Apple App Review for the App Store, and TestFlight beta review for external testers.
- **Iran:** Apple's export/sanctions rules restrict developer accounts and App Store distribution in Iran. An Apple ID / developer account enrolled in a supported country, with a matching legal entity and tax/payment details, is required. Expect the account country, the company behind it and the payment method to be checked.
- GitHub Actions `macos-latest` runners can build the unsigned simulator `.app` (see `.github/workflows/build-ios.yml`) but cannot archive or upload to App Store Connect without signing certificates, provisioning profiles and an App Store Connect API key stored as secrets.

## Build on macOS

```bash
cd apps/ios
npm install                 # installs @capacitor/core, @capacitor/cli, @capacitor/ios (7.6.11)
npx cap sync ios            # copies www/ and the Capacitor native runtime, runs pod install
npx cap open ios            # opens ios/App/App.xcodeproj in Xcode
```

In Xcode:

1. Select the `App` project → **Signing & Capabilities** → tick *Automatically manage signing* and pick your Team. Confirm the bundle identifier is `com.toolkitsmith.app`.
2. Choose a simulator or a connected device and press **Run** to verify.
3. To ship: **Product → Archive**, then **Distribute App → App Store Connect**, upload, and release through App Store review / TestFlight.

Command-line simulator build (no signing, matches CI):

```bash
xcodebuild -project ios/App/App.xcodeproj -scheme App -configuration Debug \
  -sdk iphonesimulator -derivedDataPath build CODE_SIGNING_ALLOWED=NO build
```

## CI workflow

`.github/workflows/build-ios.yml` runs on `macos-latest` on every push that touches `apps/ios/**` (and on manual dispatch). It installs Node 22, runs `npm ci`, `npx cap sync ios`, selects the latest Xcode, builds an unsigned Debug `.app` for the iOS Simulator, zips it and uploads it as the `toolkitsmith-ios-simulator` artifact. This proves the native project compiles; it does **not** produce a signed App Store build.

## Alternative: PWA (no App Store)

ToolkitSmith is already a standalone PWA with a web manifest and service worker. iPhone/iPad users can open <https://toolkitsmith.com> in Safari → **Share → Add to Home Screen** to get an icon, splash colour and full-screen standalone window with no Apple Developer account, no review and no 30% fee. For an audience in Iran this is the fastest, zero-cost path, and it can ship today.

## Risk: App Store Guideline 4.2 and 5.4

A WebView-only wrapper that loads a remote website is the classic Guideline **4.2 (Minimum Functionality)** rejection: Apple expects native value beyond a repackaged website (offline use, native integrations, push notifications, share extension, etc.). Guideline **5.4 (Apple Sites and Services)** also limits web wrappers that mimic a website or borrow system/browser behaviour, and a remote-URL shell can be rejected or asked for changes at review. Ways to reduce the risk:

- Ship real offline capability: bundle the tool pages in `www/` (Capacitor serves them locally) and register the existing service worker, rather than loading the remote URL only.
- Add native features: share sheet, haptics, local notifications, "save tool result to Files", Siri Shortcuts, clipboard integration.
- Consider whether the App Store is worth it at all given the PWA path and the Iran account restriction.

## Decisions for Arman

1. **PWA only vs. App Store:** the PWA already covers iPhone home-screen installs free; an App Store listing needs a developer account in a supported country (99 USD/year) and carries 4.2/5.4 review risk.
2. **If App Store:** keep the remote-URL shell as-is, or invest in a bundled offline build (tools inside `www/` + native features) to pass review? The current project is the minimal remote-URL shell.
3. **Who owns the Apple Developer account** (personal vs. company, country, payment method) and who holds the signing credentials.
4. **App Store metadata:** name, subtitle, screenshots, privacy policy URL (the site's `/privacy` can be reused) and age rating.
