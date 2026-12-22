# ASF Abelhas do Brasil — Architecture

## Stack

| Item          | Value                                                      |
| ------------- | ---------------------------------------------------------- |
| Framework     | Expo SDK 58 + React Native 0.88 + React 19.3               |
| Navigation    | Expo Router 58 (file-based, App Directory)                 |
| Backend       | Firebase Firestore + Firebase Storage                      |
| Local storage | AsyncStorage (`@react-native-async-storage/async-storage`) |
| Animations    | react-native-reanimated 4.7 + react-native-worklets 0.13   |
| Gestures      | react-native-gesture-handler 3 (hook API)                  |
| Language      | TypeScript strict                                          |

---

## Folder structure

```
src/
├── app/                    ← Expo Router file-based routes
│   ├── _layout.tsx         ← Root layout: providers + stack config
│   ├── (tabs)/             ← NativeTabs group
│   │   ├── _layout.tsx     ← Tab layout (expo-router/native-tabs)
│   │   ├── index.tsx       ← Species gallery
│   │   ├── conservation.tsx ← Conservation status overview
│   │   ├── about.tsx       ← About, with the button to settings
│   │   ├── biomes.tsx      ← no tab, unreachable (see IMPROVEMENTS.md)
│   │   └── preferences.tsx ← no tab, unreachable: replaced by settings.tsx
│   ├── species/[id].tsx    ← Species detail
│   ├── filters.tsx         ← Advanced filters modal
│   ├── settings.tsx        ← Language, theme, clear catalog, store and privacy links
│   ├── report.tsx          ← Report modal
│   └── onboarding.tsx      ← First-run onboarding
│
├── components/             ← Reusable components
│   ├── home/               ← HomeScreen-specific
│   ├── species/            ← SpeciesDetail-specific
│   ├── preferences/        ← Preferences-specific
│   ├── about/              ← About-specific (unused)
│   └── ui/                 ← Generic UI primitives
│
├── contexts/               ← React 19 Contexts
│   ├── ThemeContext.tsx     ← light / dark / auto
│   ├── LanguageContext.tsx  ← active language + translations
│   ├── FilterContext.tsx   ← gallery filter state
│   └── SpeciesContext.tsx  ← whole species catalog, shared by every screen
│
├── services/               ← Data access layer
│   ├── firebase.ts         ← Firebase init (reads from expo-constants)
│   ├── speciesService.ts   ← Firestore reads (whole catalog, single species)
│   ├── cacheService.ts     ← AsyncStorage offline cache
│   ├── favoritesService.ts ← Local favorites
│   ├── preferencesService.ts
│   ├── languageService.ts
│   ├── sharedLinkService.ts ← species of the link that led to the first run
│   └── storage.ts          ← AsyncStorage abstraction (swap-ready for MMKV)
│
├── types/
│   └── species.ts          ← Domain interfaces (Species, SpeciesFilter, …)
│
├── constants/
│   ├── theme.ts            ← Colors, Spacing, Typography — single source of truth
│   ├── conservation.ts     ← status order, colors and threatened set
│   └── links.ts            ← site, privacy policy, repository and store URLs
│
├── hooks/
│   ├── useColorScheme.ts   ← Reads from ThemeContext
│   ├── useThemeColor.ts    ← Returns color for current scheme
│   └── useThemeColors.ts   ← Whole palette for current scheme
│
├── locales/                ← i18n string tables
│   ├── pt-BR.ts
│   ├── en.ts
│   └── es.ts
│
├── styles/                 ← Screen styles (legacy; target: co-locate next to screens)
│   └── screens/
│       └── tabs/
│           └── preferencesStyles.ts
│
└── utils/
    ├── haptics.ts          ← Haptic feedback wrappers
    ├── speciesLink.ts      ← species id from a shared link or install referrer
    └── speciesFilters.ts   ← pure search/filter functions (unit tested)
```

At the project root:

```
scripts/
├── import-species.js           ← seed Firestore from species-data.json
├── fetch-inaturalist-photos.js ← attach iNaturalist photo credits
├── build-species-pages.js      ← site page of each species, for shared links
├── backfill-covers.js          ← backfill cover photos on existing docs
├── species-data.json           ← curated dataset (source of truth for species content)
└── firestore-example-data.json ← minimal sample for schema reference
```

---

## Routes

```
/ (root Stack)
├── /onboarding                    — first run, no back history
├── /(tabs)                        — NativeTabs
│   ├── /                          — species gallery
│   ├── /conservation              — conservation status
│   └── /about                     — about
├── /species/[id]                  — detail (presentation: card)
├── /filters                       — filters (containedTransparentModal)
├── /settings                      — settings (modal)
└── /report                        — report error (containedTransparentModal)
```

---

## Provider tree

`LanguageProvider` is the outermost.

```tsx
<LanguageProvider>
  <ThemeProvider>
    <FilterProvider>
      <SpeciesProvider>
        <NavigationThemeProvider>
          <Stack />
          <StatusBar />
          <NavigationBar />
          <AnimatedSplash />
        </NavigationThemeProvider>
      </SpeciesProvider>
    </FilterProvider>
  </ThemeProvider>
</LanguageProvider>
```

---

## Component pattern

Every complex component lives in its own folder:

```
ComponentName/
├── ComponentName.tsx   ← implementation
├── styles.ts           ← StyleSheet.create({})
├── index.ts            ← export { default } from './ComponentName'
└── constants.ts        ← (optional) local constants
```

Simple, single-file components live in `components/ui/`.

---

## Architecture decisions

| Decision                   | Rationale                                                                                               |
| -------------------------- | ------------------------------------------------------------------------------------------------------- |
| Whole catalog, cache first | Shows the cached catalog at once, downloads all species when it is older than 24h or on pull-to-refresh |
| Client-side filters        | Applied in-memory over the whole catalog (`src/utils/speciesFilters.ts`)                                |
| NativeTabs                 | `expo-router/native-tabs` gives native iOS/Android tab feel (Android `md` icons require `expo-symbols`) |
| No external state manager  | React Context is sufficient for the current scope                                                       |
| `storage.ts` abstraction   | Drop-in swap point for MMKV when native builds are available                                            |
