# ToolkitSmith — Android TWA

Android Trusted Web Activity wrapper for <https://toolkitsmith.com>, built with
[`androidbrowserhelper`](https://github.com/GoogleChrome/android-browser-helper).
It opens the live PWA full-screen in Chrome with no browser UI when the Digital
Asset Links file is verified.

| Field | Value |
| --- | --- |
| Package id | `com.toolkitsmith.app` |
| Version | `1.0.0` (versionCode 1) |
| minSdk / targetSdk / compileSdk | 21 / 35 / 35 |
| Host | `https://toolkitsmith.com` |
| Launcher activity | `com.google.androidbrowserhelper.trusted.LauncherActivity` |
| Splash colours | background `#ECEFE8`, accent `#4f46e5` |

## Layout

```
apps/android/
├── app/                        Gradle application module (manifest, resources, icons)
├── gradle/wrapper/             Gradle wrapper (8.11.1)
├── keystore/toolkitsmith-release.jks   demo release signing key (see below)
├── assetlinks.json             Digital Asset Links payload (also at repo root .well-known/)
├── play-store-icon.png         512×512 store icon
├── dist/                       built APKs and zips
├── build.gradle · settings.gradle · gradle.properties · gradlew · gradlew.bat
```

## Install the APK on a phone

1. Copy `dist/app-debug.apk` (or `dist/app-release-signed.apk`) to the phone.
2. Open it and allow "Install unknown apps" for the file manager / browser when prompted.
3. Launch **ToolkitSmith**. If the asset links are not deployed yet, Chrome shows the
   URL bar above the site; once deployed, it opens full-screen.

## Rebuild locally

Requirements: JDK 17+ (21 recommended) and the Android SDK with
`platforms;android-35` and `build-tools;35.0.0`.

```bash
cd apps/android
./gradlew assembleDebug        # app/build/outputs/apk/debug/app-debug.apk
./gradlew assembleRelease      # signed with keystore/toolkitsmith-release.jks
```

The release build reads its signing password from `gradle.properties`
(`TOOLKITSMITH_STORE_PASSWORD`, `TOOLKITSMITH_KEY_ALIAS`, `TOOLKITSMITH_KEY_PASSWORD`).
The GitHub Actions workflow `.github/workflows/build-android.yml` runs the same
commands on `ubuntu-latest` and uploads both APKs as artifacts.

## Signing key — demo only

`keystore/toolkitsmith-release.jks` is a **demo sideload key** committed so that
local builds and CI work without secrets:

- keystore type: PKCS12, alias `toolkitsmith`
- store password / key password: `toolkitsmith2026`
- SHA-256 cert fingerprint:
  `F5:6A:61:45:8D:E8:6B:8E:E4:C8:61:BE:46:EA:6F:E0:8A:3E:AD:E8:2F:D9:62:87:CA:A6:D3:0E:39:93:39:40`

**Replace this key before publishing to Google Play.** Generate a new one, keep it
out of the repository, and update `assetlinks.json` (repo root `.well-known/` and
`apps/android/assetlinks.json`) plus `app/src/main/res/values/strings.xml`
(`asset_statements`) with the new fingerprint:

```bash
keytool -genkeypair -v -keystore toolkitsmith-upload.jks -storetype PKCS12 \
  -alias toolkitsmith -keyalg RSA -keysize 2048 -validity 10000
keytool -list -v -keystore toolkitsmith-upload.jks -alias toolkitsmith | grep SHA256
```

When you enable Play App Signing, Google re-signs your app: add **both** the upload
key fingerprint and the Play App Signing key fingerprint (Play Console → Setup →
App signing) to `sha256_cert_fingerprints`.

## Digital Asset Links

1. Deploy `assetlinks.json` so it is served at
   `https://toolkitsmith.com/.well-known/assetlinks.json`
   (the copy in this repo root is at `.well-known/assetlinks.json`).
   It must be `application/json`, reachable over HTTPS with no redirects.
2. Verify with Google's checker:
   `https://digitalassetlinks.googleapis.com/v1/statements:list?source.web.site=https://toolkitsmith.com&relation=delegate_permission/common.handle_all_urls`
3. Reinstall the app (or clear Chrome's app data) after changing the file — Android
   caches the verification. On a phone: `adb shell pm verify-app-links --re-verify com.toolkitsmith.app`.

Without this file the TWA still works, but it opens with the browser address bar.

## Google Play prerequisites

- A Google Play developer account: **25 USD one-time** registration fee, plus
  identity verification.
- Google Play is **not available for developers in Iran** (US sanctions): a Play
  Console account cannot be registered from Iran, payments are not accepted, and
  Play services are unavailable there. Publishing through Play requires an eligible
  country/entity; sideloading the APKs or distributing them from the website works
  without Play.
- New apps must target API 35 (this project does) and ship an Android App Bundle
  (`./gradlew bundleRelease`) for Play.
- Replace the demo keystore and deploy the asset links before submitting.
