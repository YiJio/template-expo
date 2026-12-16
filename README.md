# PROJECT NAME
(more shield badges here for completion of projects for the most part)

App Store: [link]() | Google Play: [link]()

## Overview

## Pick Up Where You Left Off

```bash
npm install
npm run dev      # scan the QR code with the Expo Go app on your phone
```

* **Status:**
* **Next steps:**
* **Known problems:**
* **Released version:** (iOS / Android)
* **Env values and store logins live in:** (password manager / EAS)

## Utilization
(mostly explaining the package.json as well)

* Framework: Expo SDK 58 (React Native 0.88, React 19) + TypeScript
* Notable libraries used
  * Expo Router - file-based screens and transitions
  * @gorhom/bottom-sheet - bottom sheets and dropdowns
  * @react-native-community/datetimepicker - native date and time pickers
  * Reanimated - animations
  * ...
* Services
  * ? - authentication
  * ? - database
  * ...

## Running It on Windows

### On your own phone (easiest)

1. Install **Expo Go** from Google Play.
2. Run `npm run dev` and scan the QR code with Expo Go.

The phone and computer must be on the same Wi-Fi. If they cannot connect (office or public Wi-Fi, VPN, firewall), use `npx expo start --tunnel`, which is slower.

iPhone: Expo's [setup guide](https://docs.expo.dev/get-started/set-up-your-environment/) says Expo Go on a physical iPhone now needs a paid Apple Developer account (installed through `npx eas-cli@latest go` and TestFlight). Check the guide before relying on it.

### On the Android emulator

1. Install [Android Studio](https://developer.android.com/studio). In **More Actions > SDK Manager** install an SDK Platform and, under SDK Tools, *Android Emulator* and *Platform-Tools*.
2. In **Virtual Device Manager**, create a phone.
3. Tell Windows where the SDK is (once, in PowerShell, then reopen VS Code):

```powershell
[Environment]::SetEnvironmentVariable('ANDROID_HOME', "$env:LOCALAPPDATA\Android\Sdk", 'User')
[Environment]::SetEnvironmentVariable('Path', [Environment]::GetEnvironmentVariable('Path','User') + ";$env:LOCALAPPDATA\Android\Sdk\platform-tools", 'User')
```

4. Start the phone from Device Manager, then `npm run android`. It installs Expo Go on the emulator for you.

VS Code: the **Expo Tools** extension helps with `app.json` and `eas.json`.

### Development builds

Libraries with their own native code (WeChat, some Firebase products) do not run in Expo Go. Build your own dev app with `npx expo install expo-dev-client`, then `npx expo run:android`. That also needs a JDK (Expo's docs ask for JDK 17: `winget install Microsoft.OpenJDK.17`) and `JAVA_HOME`.

## Scripts

| Command | Does |
| ------- | ---- |
| `npm run dev` | Start the dev server |
| `npm run android` / `npm run ios` | Open on an emulator / simulator (iOS needs a Mac) |
| `npm run preview:android` / `preview:ios` | Installable test build |
| `npm run build:android` / `build:ios` / `build:all` | Store build |
| `npm run submit:android` / `submit:ios` | Upload the latest build to the store |
| `npm run typecheck`, `npm run lint` | Check the code |
| `npm run add:wechat` | Add WeChat login (see below) |
| `npm run doctor` | Check the Expo setup and versions |

## Project Structure

```text
src/
├── app/                 # every file here is a screen
│   ├── _layout.tsx      # providers, signed-in vs signed-out screens
│   ├── (auth)/          # signin, signup
│   ├── (tabs)/          # index (UI showcase), items, settings
│   ├── items/[id].tsx   # edit screen
│   └── modal.tsx        # modal transition sample
├── components/
│   ├── primitives/      # button/, text-field/, dropdown/, date-field/, sheet/
│   ├── templates/       # screen/
│   └── auth-form.tsx
├── services/            # data: index.ts + mock/, firebase/, rest/
├── lib/                 # firebase.ts (setup only)
├── contexts/            # *.context.tsx
├── hooks/               # use-*.ts
├── constants/           # theme.ts (spacing, colors, light and dark)
├── types/
└── utils/               # *.util.ts
assets/images/           # icon and splash (replace before release)
app.json                 # app name, ids, icons, plugins
eas.json                 # build and submit profiles
```

## Using the UI Pieces

| Need | Use |
| ---- | --- |
| Bottom sheet | `<Sheet ref={ref}>`, then `ref.current?.present()`. Put `inSheet` on any `TextField` inside it |
| Dropdown | `<Dropdown label options value onChange />` |
| Date / time | `<DateField mode='date' \| 'time' value onChange />` |
| Screen transition | `animation` / `presentation` on a `Stack.Screen` in `app/_layout.tsx` (`slide_from_right`, `fade`, `modal`, ...) |
| Animate list items | Reanimated `entering`, `exiting`, `layout` (see `(tabs)/items.tsx`) |

## Data: Services

Screens import from `@/services`. One line in `src/services/index.ts` picks the source:

| Provider | Use it when | Setup |
| -------- | ----------- | ----- |
| `mock` (default) | Building UI | None. Fake auth: never release it |
| `firebase` | No private backend | See below |
| `rest` | You have template-node or template-nest | `EXPO_PUBLIC_API_URL` |

**Firebase:** create a project in the Firebase console, enable **Authentication > Email/Password** and **Firestore**, add a *Web* app and copy its config into `.env`, then publish `services/firebase/firestore.rules`. Those rules are what protect your data. This uses the Firebase JS SDK, which works in Expo Go; push notifications, Crashlytics or Analytics need `@react-native-firebase` and a development build instead.

**REST:** a phone cannot reach `localhost`, so use your computer's network IP (`10.0.2.2` on the Android emulator). Release builds need an `https` URL.

## WeChat Login (optional)

Not installed by default, so the app keeps working in Expo Go. Add it only to projects that need it:

```bash
npm run add:wechat -- wx1234567890abcdef example.com
```

This installs `expo-wechat`, edits `app.json`, adds the values to `.env`, and turns on the **Sign in with WeChat** and **Bind WeChat** buttons.

Before it can work you need:

1. A developer account and an approved **mobile app** on [open.weixin.qq.com](https://open.weixin.qq.com), with WeChat Login enabled. Check their requirements first: approval takes time and may require a verified company.
2. A domain set up as an iOS [universal link](https://developer.apple.com/documentation/xcode/supporting-associated-domains), the same one you give WeChat. Also register your Android package name and signature there.
3. The `rest` services, pointing at template-node or template-nest with `WECHAT_APP_ID` and `WECHAT_APP_SECRET` set. **The AppSecret stays on the server.** Firebase has no WeChat provider.
4. A development build, because Expo Go cannot load WeChat's code: `npx expo install expo-dev-client`, then `npx expo run:android` or an EAS build.
5. To show your privacy consent before WeChat starts, and, on iOS, an equivalent private sign-in option such as Sign in with Apple (guideline 4.8).

Binding works like the other templates: one account can have WeChat and email, and a WeChat that belongs to another account is never moved.

## Conventions

* Files and folders: lowercase kebab-case with a role suffix: `date.util.ts`, `user.context.tsx`, `items.firebase.ts`, `use-items.ts`
* Each component gets its own folder with a `styles.ts`
* Components and types: `PascalCase`; functions and variables: `camelCase`
* Screen files are named by their URL; groups use `(name)` instead of `_name`, which Expo Router requires
* Keep components out of `app/`, since every file there becomes a screen
* `@/` means `src/`

---

# Building and Publishing

Builds run on Expo's servers (EAS), so you can build **iOS apps from Windows**. The free plan has a limited number of builds per month.

## 1. Accounts (once)

| Account | For | Cost (check current price) |
| ------- | --- | -------------------------- |
| [expo.dev](https://expo.dev) | Building | Free to start |
| [Apple Developer Program](https://developer.apple.com/programs/) | App Store | About US$99 per year |
| [Google Play Console](https://play.google.com/console) | Play Store | About US$25 once |

## 2. Prepare the app (once per project)

1. In `app.json` set `name`, `slug`, `scheme`, `ios.bundleIdentifier` and `android.package` (like `com.yourname.appname`). **The last two can never change after release.**
2. Replace the images in `assets/images/`: `icon.png` (1024x1024, no transparency), `splash-icon.png`, and the three `android-icon-*.png`.
3. Switch `services/` off `mock`.
4. Link the project to Expo:

```bash
npx eas-cli@latest login
npx eas-cli@latest init
```

5. Add env values for store builds. Once `.env` is git-ignored, EAS does not receive it:

```bash
npx eas-cli@latest env:create --environment production --name EXPO_PUBLIC_FIREBASE_API_KEY --value YOUR_VALUE --visibility plaintext
```

Repeat for each variable, and for `--environment preview` if you make preview builds.

## 3. Test on real devices

```bash
npm run preview:android   # gives a link to an .apk you can install
npm run preview:ios       # iPhones must be registered first: npx eas-cli@latest device:create
```

## 4. Google Play

1. Play Console > **Create app**.
2. Create a Google service account key so EAS can upload ([Expo's guide](https://docs.expo.dev/submit/android/)), then add it with `npx eas-cli@latest credentials --platform android`. **Never commit the JSON file.**
3. Build and upload. It lands on the **internal testing** track:

```bash
npm run build:android
npm run submit:android
```

If Play refuses the first automated upload, download the `.aab` from expo.dev and upload it by hand once.

4. Complete the store listing: description, screenshots, 512x512 icon, 1024x500 feature graphic, privacy policy URL, **Data safety**, content rating, target audience. If people can create accounts, Play also asks for a web page where they can request deletion.
5. **New personal developer accounts** (created after 13 November 2023) must run a closed test with **at least 12 testers opted in for 14 days in a row** before they can apply for production. Start early.
6. After approval, promote the release to **Production**.

Play requires target API 36; SDK 58 already targets it.

## 5. Apple App Store

1. In [App Store Connect](https://appstoreconnect.apple.com), create a new app with your bundle identifier.
2. Copy its **Apple ID** number (App Information) into `eas.json`:

```json
"submit": { "production": { "ios": { "ascAppId": "1234567890" } } }
```

3. Build and upload. EAS asks you to sign in to Apple and manages certificates for you:

```bash
npm run build:ios
npm run submit:ios
```

4. Test through **TestFlight**.
5. Complete the listing: description, screenshots, support URL, privacy policy URL, **App Privacy** answers, age rating, and a **demo account** in the review notes.
6. Submit for review.

Common rejection causes:

* Accounts can be created but not deleted inside the app (already covered by Settings, once your provider supports it).
* You add Google or another social login without an equivalent private option such as **Sign in with Apple** (guideline 4.8).
* No demo account, crashes, or placeholder content.

## 6. Releasing an update

1. Raise `version` in `app.json` (for example `1.0.1`). Build numbers increase automatically.
2. `npm run build:all`, then `npm run submit:android` and `npm run submit:ios`.
3. Publish the new release in each store's console.
4. Add it to the CHANGELOG.

## Store rules change

Checked 2026-12-15. Before a release, look at [Apple's upcoming requirements](https://developer.apple.com/news/upcoming-requirements/) and [Play's target API policy](https://support.google.com/googleplay/android-developer/answer/11926878). To upgrade Expo: `npx expo install expo@latest --fix`, then `npm run doctor`.

---

# Template Guide
_Delete this section once the project is set up._

## New Project Setup

1. Edit `package.json` and `app.json` **before** installing.
2. `npm install`, then `npm run dev`. Needs Node 22.13 or newer. If Expo Go says it does not support this SDK, make a [development build](https://docs.expo.dev/develop/development-builds/introduction/).
3. Add packages with `npx expo install <name>` so versions match the SDK.
4. In `.gitignore`, uncomment `.env*` **before the first commit**, then check that `git check-ignore .env` prints `.env`. If you kept the template's git history, `.env` is already tracked: run `git rm --cached .env`.

## Trimming Checklist

- [ ] Unused `services/` folders (`rest/` also uses `expo-secure-store`)
- [ ] `lib/firebase.ts` + `firebase`
- [ ] `dropdown/`, `date-field/` + `@react-native-community/datetimepicker`
- [ ] Sample `items` screens and `modal.tsx`
- [ ] `extras/`, `scripts/add-wechat.js` and the `add:wechat` script, if you will never use WeChat
- [ ] `notes.txt`

## Changelog
See [CHANGELOG.md](CHANGELOG.md).
