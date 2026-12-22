# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

# ASF Abelhas do Brasil

Mobile catalog of Brazilian native stingless bees (ASF). Users browse, filter and read detailed profiles of bee species — 3 languages, light/dark theme.

## Documentation

@docs/ARCHITECTURE.md
@docs/SETUP.md
@docs/DATA_FLOWS.md
@docs/PATTERNS.md
@docs/DESIGN.md
@docs/VERSIONING.md
@docs/CONTRIBUTING.md
@docs/IMPROVEMENTS.md

---

## Commands

```bash
npm start              # Expo dev server (Metro bundler)
npm run ios            # iOS simulator
npm run android        # Android emulator
npm run lint           # ESLint
npm run lint:fix       # ESLint with auto-fix
npm run format:check   # Prettier check
npm run format         # Prettier write
npm run type:check     # TypeScript (tsc --noEmit)
npm test               # Jest (jest-expo)
```

Before committing: `npm run lint && npm run format:check && npm run type:check && npm test`

---

## Stack

| Item          | Value                                                    |
| ------------- | -------------------------------------------------------- |
| Framework     | Expo SDK 58 + React Native 0.88 + React 19.3             |
| Navigation    | Expo Router 58 (file-based, App Directory)               |
| Backend       | Firebase Firestore + Firebase Storage                    |
| Local storage | AsyncStorage (abstracted in `storage.ts` — MMKV-ready)   |
| Animations    | react-native-reanimated 4.7 + react-native-worklets 0.13 |
| Gestures      | react-native-gesture-handler 3 (hook API)                |
| Language      | TypeScript strict                                        |

## Structure

```
src/
├── app/           ← routes (screens import styles from src/styles/)
├── components/    ← folder pattern: ComponentName/ + styles.ts + index.ts
├── contexts/      ← ThemeContext, LanguageContext, FilterContext, SpeciesContext
├── services/      ← Firebase + AsyncStorage
├── styles/        ← screen styles (legacy location; target: co-locate next to screens)
├── types/         ← Species, SpeciesFilter, …
├── constants/     ← theme.ts (Colors, Spacing, Typography)
├── hooks/         ← useColorScheme, useThemeColor
├── locales/       ← pt-BR.ts, en.ts, es.ts
└── utils/         ← haptics.ts, speciesFilters.ts
```

---

## Rules

- **Code in English** — variables, functions, types, comments
- **UI strings in Portuguese** — all user-visible text (base language)
- No hardcoded colors — always `Colors[colorScheme]` from `@/constants/theme`
- No hardcoded spacing — always `Spacing.*` from `@/constants/theme`
- No `any` — use `Timestamp` for Firestore dates, `unknown` + type guards elsewhere
- `use(Context)` from React 19 — not `useContext`
- No `React.FC` — explicit function declarations with typed props
- `useFocusEffect` callbacks must be wrapped in `useCallback`
- New visible text → add key to all 3 locale files (`pt-BR.ts`, `en.ts`, `es.ts`)
- Commits in English, Conventional Commits format (see `docs/CONTRIBUTING.md`)

## Environment & config

- Credentials live in `.env` (gitignored) — copy from `.env.example`
- **`app.config.js`** (not `app.json`) reads `.env` via `dotenv` and injects into `expo-constants` — Firebase credentials are read at runtime from `Constants.expoConfig.extra`
- Firebase field names in Firestore must be exact — a trailing space (`"featured "`) makes `where('featured', '==', true)` return 0 results silently

## Architecture decisions

- **Whole catalog, cache first** — `SpeciesContext` shows the cached catalog, then downloads all species when it is older than 24h or on pull-to-refresh
- **Client-side filters** — `filterSpecies()` runs in memory over the whole catalog; never over a page
- **NativeTabs** — `expo-router/native-tabs` for native tab behavior on iOS/Android (Android `md` icons require `expo-symbols`)
- **No external state manager** — React Context is sufficient
- **`storage.ts` abstraction** — drop-in swap point for MMKV
- **expo-router SDK 58** — no direct `@react-navigation/*` imports; use re-exports from `expo-router` (`ThemeProvider`, `DarkTheme`, `DefaultTheme`)

## Skeleton loading

`src/components/ui/SkeletonLoader.tsx` exports:

- `default SkeletonLoader` — generic animated block
- `SkeletonSpeciesCard` — card used in the gallery list
- `SkeletonSpeciesDetail` — full-screen skeleton for the species detail screen

## Known tech debt

See `docs/IMPROVEMENTS.md`.
