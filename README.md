# VoiceNova — mobile development checkpoint v0.1.1

VoiceNova is an accessibility-focused mobile communication companion for people who benefit from plain language, pictures, voice, and additional communication support. The app targets **Android and iOS** using React Native and Expo SDK 54. It is not a website. This is a source-code development checkpoint, not a signed or device-tested APK/IPA.

## Quick start — Chrome mobile preview (no Android Studio)

This update adds browser-specific device adapters to the same 37-screen React Native app. Open VoiceNovaApp in VS Code, open a terminal, and run:

```powershell
npm ci
npm run web
```

Open the URL printed in the terminal (usually http://localhost:8081). In Chrome, open Developer Tools with F12 and toggle the device toolbar with Ctrl+Shift+M. Select a phone-sized viewport. The native Android/iOS code is retained for future builds.

Local communication, profiles, pictures, routines and reminders work without the optional backend. Chrome speech recognition and TTS depend on browser permissions/services. Contacts can be tested with explicitly entered dummy details in preview; actual phone contact access, dialer, background notifications and native wake/recording behavior require a device. Browser photo/audio persistence uses data URLs and may be limited by browser storage quota. The preview PIN uses localStorage, not secure native storage. Use dummy profile information when testing. Chrome web runtime has not been launched in the restricted build workspace.

If you later turn on the backend, use localhost:8000 in .env for desktop browser testing, and restart the web dev server. The backend permits local web preview origins (8081/8082). If Expo chooses a different port, set VOICENOVA_WEB_ORIGINS to that exact localhost origin when starting the backend.

## Native build — Android first

1. Extract this folder. Install Node.js 22 or newer and Android Studio with the Android SDK if they are not already installed. A physical Android device requires USB debugging and the appropriate drivers.
2. Open the extracted **VoiceNovaApp** folder in VS Code. In its Terminal run:

   ```powershell
   npm ci
   npx expo install --check
   npm run typecheck
   ```

3. Start an Android emulator in Android Studio, or connect the Android phone by USB and approve debugging. Check that the phone or emulator is connected:

   ```powershell
   adb devices
   npm run android
   ```

   The first build can take several minutes. A native development build is required for speech recognition. Do not use ordinary Expo Go as a substitute for the native development build.
4. When rebuilding only JavaScript after the first native build, run `npm start`. Open the installed VoiceNova development client and connect to Metro on the same network. Changes to native permissions or native dependencies require rebuilding.
5. iOS: on macOS with Xcode, run `npm run ios`. If using Windows, iOS compilation and device distribution require a macOS/Xcode environment or an appropriately configured cloud build with Apple provisioning. EAS build profiles are included but not run here.

## Optional backend

VoiceNova works locally by default: profile merging, picture/word message clarification, basic English simplification, favourites, routines and saved content do not require an API key. The native device features use device services and permissions. The backend provides profile processing, clarification, simplification, and an optional AI/vision path. It does not store personal data or contacts.

Open a separate terminal inside VoiceNovaApp/backend. For a local-only first test:

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
$env:VOICENOVA_DEV_TOKEN = (python -c "import secrets; print(secrets.token_urlsafe(32))")
python -m uvicorn server:app --host 127.0.0.1 --port 8000
```

Open http://127.0.0.1:8000/health. To connect an actual phone, use a trusted local network, change the server bind to `--host 0.0.0.0` and set the mobile API URL to the development computer's reachable private IP address (for example http://192.168.x.x:8000; use the actual IP). Android emulators normally use http://10.0.2.2:8000 to reach the development machine. HTTP is for a private development network only; use HTTPS for distributed builds. If the platform rejects cleartext connections, use an HTTPS development endpoint.

Copy the root .env.example to .env and fill in these two variables:

```text
EXPO_PUBLIC_API_URL=http://YOUR_COMPUTER_IP:8000
EXPO_PUBLIC_DEV_TOKEN=the-same-generated-development-token
```

Restart Metro after modifying .env. In the app's Privacy & access screen, explicitly enable External processing. Until then nothing is sent to the backend.

**Optional live AI:** configure OPENAI_API_KEY and VOICENOVA_MODEL in the backend terminal environment, selecting a model available to your API account that accepts text and, for OCR, image inputs. Keep the API key server-side, never in the mobile .env. The app requires explicit consent for external processing and always presents proposed messages for user review. Without the optional provider credentials, deterministic rules remain active and automatic image-to-text is unavailable. No live provider invocation was tested in this checkpoint.

The EXPO_PUBLIC_DEV_TOKEN is visible in a development app bundle. It protects local demonstrations from random requests, not production users. Before any public deployment use proper authentication, HTTPS, rate limits, application security reviews and a privacy review.

## Source structure

- App.tsx — the 37 mobile screens, navigation, user confirmation and device service connections.
- src/catalog.ts — 16 categories, 157 built-in labelled picture symbols, 57 categorized phrases and the 37 route titles.
- src/domain.ts — offline rules, explicit-label profile processing, favourite ordering, contact search and picture sentences.
- src/service.ts — optional backend API client; deterministic offline fallback.
- src/ui.tsx — reusable accessible visual components, picture sequencing and persistent display preferences.
- backend/server.py — FastAPI processing endpoints; optional provider calls with no server-side storage.
- tests/domain.test.mjs and backend/test_server.py — automated tests.
- design/ — approved 37-screen HTML design reference (not used as the application runtime).
- assets/ — app icon.

## First demo flow

1. Start setup with caregiver; answer a question, add typed details, then speak details. Review all three sources before saving.
2. Open Caregiver dashboard → Pictures and favourites → a category. Star pictures and phrases. They appear first within that category.
3. Home → Express → Pictures → People → I, then Places → Home. Find my meaning. Select from the three home interpretations, review the message, then explicitly tap Confirm & speak.
4. Understand → Listen or read text. Provide an instruction such as “Utilize the water bottle, then commence washing hands.” Review simple text, labelled picture sentence and read-aloud; show one step at a time and complete the optional check.
5. Guide Me → choose a routine and mark a step done. Remember → save a reminder.
6. Quick needs → Trusted contacts. Grant permission, type part of a name OR phone number, choose the intended contact. Only selected contacts are persisted. Confirm before opening the phone dialer; no automatic calls.
7. Privacy & access → test disabling external processing, recording retention, caregiver controls and deletion.

## Important boundaries

- Speech recognition, text-to-speech and device services are native integrations in source, **not validated on a physical device here**. Speech recognition may be processed by the operating system's speech service, independently of the optional VoiceNova backend switch. Wake phrase is available only after an explicit foreground listening session; no background always-on microphone.
- Built-in picture symbols are labelled OS emoji placeholders, not the final pictogram/GIF art library. User-selected personal photos are supported. Picture sequences support user-triggered playback and reduced-motion static navigation; actual object/action GIF assets are a later polish task.
- Local profile and selected contact data are in app sandbox storage. The caregiver PIN is in SecureStore but is a prototype convenience control, not a complete account/security boundary. Profile data is not separately encrypted in this checkpoint.
- Rule-based language processing is English-oriented and does not reliably understand every hesitant utterance. It can suggest alternatives and preserve the original; users must review. Speech language can be selected, but the UI is English; localization and user testing remain.
- Text and picture explanations are assistive, not authoritative (particularly if instructions involve safety, medicine, legal or emergency situations). Preserve and review originals; seek human assistance when uncertain.
- Device notification permission and delivery, contact selection, OCR and speech need actual device tests. No formal BIS compliance or accessibility certification is claimed.
- The accessibility target is BIS IS 17802 Part 1, with Part 2 relevant to conformance testing. See TESTING.md.

## Tests

```powershell
npm test
cd backend
python -m unittest -v test_server.py
```

Check BUILD_STATUS.md for verification results. The install was blocked by a package-download restriction in the build environment; the generated dependency lockfile resolves successfully. No APK, IPA, or Metro device run was produced here.

## Documentation references

- Expo SDK: https://docs.expo.dev/versions/
- Native development builds: https://docs.expo.dev/develop/development-builds/introduction/
- Native speech recognition library: https://github.com/jamsch/expo-speech-recognition
- Optional vision API: https://developers.openai.com/api/docs/guides/images-vision
