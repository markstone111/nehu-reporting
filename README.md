# KaSunwai — Student Mobile App (`nehu-issue-report-feedback`)

> **North-Eastern Hill University (NEHU), Shillong**  
> AI-Assisted Campus Grievance Reporting, OCR Student Verification & Resolution Tracking App.

[![Expo SDK](https://img.shields.io/badge/Expo-SDK%2058-000020?style=flat&logo=expo)](https://expo.dev/)
[![React Native](https://img.shields.io/badge/React%20Native-0.88.1-61DAFB?style=flat&logo=react)](https://reactnative.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=flat&logo=typescript)](https://www.typescriptlang.org/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)

---

## Key Features

- **OCR-Verified Student Onboarding (`app/(auth)/register.tsx`):** Captures NEHU student ID cards with a `16:10` crop via `expo-image-picker`, compresses on-device (`1200px` max width, JPEG `0.70`), and streams via native `XMLHttpRequest` (`45s` timeout) to the Cloud Run `PP-OCRv6` service (`POST /api/ocr`), auto-filling `name`, `id_number`, `department`, `programme`, `year_of_admission`, and `valid_upto` before registering with `POST /api/v1/users` (minimum password length: `8` characters on mobile registration/login validation).
- **Canonical Categories & Strict NEHU Shillong Locations:**
  - Supports **5 categories** (`Hostel and Residential`, `Academic and Department`, `Campus and Facilities (Central Level)`, `Library and Research Facilities`, `Sports and Gymnasium`) and **18 mandatory subcategories** (`src/constants/categories.ts`).
  - Enforces **91 canonical NEHU Shillong campus locations** (`src/services/location.service.ts`) — 25 hostels, 40 school-split academic departments/centres, 15 campus facilities, 6 library/research centers, and 5 sports venues (Tura excluded).
- **Dual-Channel Grievance Submission:**
  - **Structured Form (`app/(app)/report/form.tsx`):** Single-selection category collapse revealing mandatory subcategories, filtered autocomplete suggestions strictly accepting listed NEHU Shillong locations, `5–100` character title validation, and `5–300` word description limits (`max 2000 chars`).
  - **Two-Tier AI Assistant (`src/hooks/useChatbot.ts`):**
    1. **Tier 1 — Google Gemini (`src/services/gemini.service.ts`):** Uses `gemini-2.0-flash-lite` (fallback `gemini-2.0-flash`, `4.5s` timeout) to extract category/subcategory UUIDs and official NEHU locations from English, campus shorthand, or Hinglish text.
    2. **Tier 2 — Instant Local Heuristic State Machine:** Immediately handles offline/fallback triage with strict canonical location guardrails (`findCanonicalLocation`, `searchMatchingLocations`) and renders `DraftReviewCard` for 1-tap submission.
- **7-State Resolution Timeline & Deep-Linked Push Alerts:** Normalizes backend states into `SUBMITTED`, `UNDER_REVIEW`, `ASSIGNED`, `IN_PROGRESS`, `RESOLVED`, `CLOSED`, and `ESCALATED` (`app/(app)/issues/[id].tsx`). Registers FCM tokens via `POST /notifications/token`, configures Android channels (`nehu_grievance_updates`, `nehu_campus_advisories`), shows foreground `NotificationToast` banners, and routes notifications via the `nehu://` deep-link scheme.
- **Runtime Gateway Configuration & Compressed APK Builds:** Long-pressing the version label on the Profile screen opens `app/dev/settings.tsx` to configure `baseApiUrl` when `EXPO_PUBLIC_API_URL` is unset (defaults to `http://10.0.2.2:8080/api/v1` for the Android emulator). Android production builds use `expo-build-properties` (`arm64-v8a`, minification, `enableShrinkResourcesInReleaseBuilds`, and bundle compression).

---

## Tech Stack

| Layer | Technology | Version |
| :--- | :--- | :--- |
| **Runtime & UI** | React Native, React | `0.88.1`, `19.3.0` |
| **Platform & Routing** | Expo SDK, Expo Router | `~58.0.26`, `~58.0.32` |
| **Language** | TypeScript (strict) | `~6.0.3` |
| **Client & Server State** | Zustand, TanStack React Query | `^5.0.15`, `^5.103.1` |
| **Networking & Storage** | Axios, `expo-secure-store`, AsyncStorage | `^1.20.0`, `~58.0.3`, `2.2.0` |
| **Media & Notifications** | `expo-image-picker`, `expo-image-manipulator`, `expo-notifications` | `~58.0.10`, `~58.0.16`, `~58.1.9` |
| **Animations & Build** | `react-native-reanimated`, `expo-build-properties` | `4.7.1`, `~58.0.12` |

---

## Project Structure

```text
nehu-issue-report-feedback/
├── app/
│   ├── (auth)/              # login.tsx, register.tsx (ID OCR onboarding)
│   ├── (app)/
│   │   ├── (tabs)/          # Home, My Issues, Report hub, Notifications, Profile
│   │   ├── issues/[id].tsx  # 7-state timeline detail screen
│   │   └── report/          # form.tsx (structured form) & chatbot.tsx (AI assistant)
│   └── dev/settings.tsx     # Runtime API gateway switcher
├── src/
│   ├── api/                 # auth.api.ts, chatbot.api.ts (unused legacy), issues.api.ts, notifications.api.ts, client.ts
│   ├── components/          # chatbot/, common/, issue/, layout/, notification/
│   ├── constants/           # categories.ts (5 cats / 18 subcats), limits.ts, theme.ts
│   ├── hooks/               # useAuth, useIssues, useChatbot, useNotifications
│   ├── services/            # gemini.service.ts, image.service.ts, location.service.ts, notification.service.ts, storage.service.ts
│   ├── store/               # auth.store.ts, settings.store.ts
│   ├── types/api.types.ts   # API & domain types
│   └── utils/               # date, error, logger, text & validation helpers
├── docs/                    # API contracts, notification & architecture specs
├── app.json                 # Expo config ("name": "KaSunwai", package: ac.nehu.issuereport)
├── eas.json                 # EAS Build APK profiles (development, preview, production)
└── package.json             # Dependencies & npm scripts
```

---

## Getting Started

### Prerequisites
- **Node.js** 20+ and **npm**
- **Android Studio / Physical Android Device** (or **Expo Go** / EAS development build)

### 1. Environment Setup

```bash
cp .env.example .env
```

Set your endpoints and Gemini API key in `.env`:

```env
EXPO_PUBLIC_API_URL=http://localhost:8080/api/v1
EXPO_PUBLIC_OCR_URL=https://kasunwai-ocr-294086420184.asia-southeast1.run.app/api/ocr
EXPO_PUBLIC_GEMINI_API_KEY=your_gemini_api_key_here
```

### 2. Install & Run

```bash
npm install
npx expo start -c
```

Scan the QR code in Expo Go or launch on an Android emulator (`npm run android`).

---

## Verification & Android APK Build

```bash
# TypeScript type check
npm run type-check

# ESLint check
npm run lint

# Prettier formatting check
npm run format:check

# Build compressed release APK (arm64-v8a) via EAS
npx eas-cli build -p android --profile production
```

---

## Documentation & License

- Detailed contracts and backend integration guides live in [`docs/README.md`](./docs/README.md).
- Licensed under the MIT License — see [LICENSE](./LICENSE).
