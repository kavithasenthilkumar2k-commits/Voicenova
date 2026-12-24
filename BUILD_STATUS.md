# VoiceNova v0.1.1 — development status

## Implemented in source
- All 37 native screen routes, responsive header, always-visible Listen/Read aloud actions.
- Q&A + free text + voice onboarding and editable review, explicit tagged notes, persistent local profiles.
- 16 categories, 157 built-in symbols, 57 categorized phrases, per-category favourite ordering for pictures/phrases, personal photo selection, mixed input composition.
- User-reviewed interpretation alternatives, no automatic speaking of generated responses.
- Offline simple-text/picture sentences, steps, optional comprehension checks, basic conversation companion and summary path.
- Caregiver dashboard, routines, reminders, saved explanations and phrases, selected local trusted contacts.
- Native service source wiring for speech recognition, audio recording/playback, TTS, camera/gallery, contact permissions and local notification scheduling.
- Optional FastAPI backend with development token authentication, consent-gated requests, deterministic fallback and optional OpenAI API text/vision adapter. No API key bundled.
- Storage/privacy toggles, reduced-motion option, large-text and contrast controls, screen-reader labels on controls, local deletion flows.

## Verified in this workspace
- npm dependency resolution / package-lock-only generation: passed.
- TypeScript/TSX syntax transpilation of every source file: passed.
- Strict TypeScript checks of the pure catalog and domain modules: passed.
- Automated domain assertions: passed (37 routes, catalogue counts, unique picture IDs, three-source profile merge, I + Home clarification, water clarification, simplification preserving original, contact name/number search, favourite ordering, picture word ordering, privacy defaults).
- FastAPI TestClient: seven tests passed (health, development-token enforcement, profile processing, clarification, simplification, unconfigured OCR, invalid input validation).
- All 37 actual screen cases present in source.

## Still pending / not claimed complete
- npm ci with all packages, full native-module TypeScript checking, Metro bundling, Android/iOS compilation and runtime/UI verification. Initial package download failed with HTTP 403 in the restricted execution environment. No Android SDK/Xcode device build was performed here.
- Actual speech recognition and raw recording interoperability; voice wake session on devices; permissions and platform-specific behavior.
- Live optional LLM and OCR with a configured API account. Rule fallback works; not a live AI demonstration.
- Final visual match to approved design boards; custom accessible, licensed picture library and action GIFs; language localization.
- Production-grade authentication, data encryption/retention, secure hosting, device testing, usability and BIS conformance assessment.

This checkpoint is intentionally source-only, so development can continue without misleading an incomplete native build as an installed application.

## Browser preview update
- Expo web dependencies and platform-specific adapters added; imports avoid native-only device code on web.
- Chrome speech, TTS, picture picker, manual dummy contact testing, and session/local storage have browser implementations; native background notification and dialing intentionally disabled in browser.
- Full Chrome runtime test and native compilation remain pending because package downloads were restricted.
