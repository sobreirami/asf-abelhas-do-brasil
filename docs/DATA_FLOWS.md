# ASF Abelhas do Brasil — Data Flows

## Species catalog

```
SpeciesProvider (app start)
  ├── getCachedCatalog()          → AsyncStorage, shown immediately
  └── no cache, or cache older than 24h → fetchCatalog()
        ├── getDocsFromServer(species)  → every document, sorted by commonName (pt-BR)
        ├── cacheCatalog(species)       → AsyncStorage
        └── on error: keeps the cached list, sets `error`

useSpecies() → { species, featuredSpecies, loading, error, refresh }
  used by the gallery, the conservation tab and the species detail screen
Pull-to-refresh in the gallery → refresh() → always downloads
```

Search, filters and conservation stats run in memory, so they need every species: never feed them a page of the collection.

---

## Offline strategy

**Cache first, refreshed every 24 hours.** Use `getDocsFromServer` / `getDocFromServer`, not `getDocs`: offline, `getDocs` resolves with an empty snapshot instead of failing, which would overwrite the cache with nothing.

`clearSpeciesCache()` removes downloaded species only. Preferences, favorites and the onboarding flag are kept.

---

## Filters

```
FilterContext
  activeFilters: FilterOptions     ← global state
  pendingTagFilter: string | null  ← tag selected from species detail

HomeScreen
  useFocusEffect (useCallback) → applies pendingTagFilter on screen focus
  useMemo([species, activeFilters, searchText]) → filterSpecies() runs client-side

FiltersScreen (modal)
  → updates activeFilters in context → HomeScreen re-renders
```

Client-side filters applied in-memory:

| Filter               | Source                                             |
| -------------------- | -------------------------------------------------- |
| `searchText`         | names contain the text, ignoring case and accents  |
| `temperament`        | exact match (`docile` / `defensive` / `caustic`)   |
| `sociality`          | exact match (`eusocial` / `solitary` / `communal`) |
| `regions`            | array-contains-any                                 |
| `biomes`             | array-contains-any                                 |
| `conservationStatus` | exact match                                        |
| `tags`               | array-contains-any                                 |

---

## Onboarding

```
App start (_layout.tsx)
  → AsyncStorage.getItem('@onboarding_completed')
      ├── null   → router.replace('/onboarding')
      └── 'true' → continue to (tabs)

OnboardingScreen (finish)
  → AsyncStorage.setItem('@onboarding_completed', 'true')
  → router.replace('/(tabs)')
  → getSharedSpeciesId() → router.push('/species/{id}') when a shared link led here
```

---

## Shared species links

```
https://asfabelhasdobrasil.com.br/species/{id}
  ├── app installed and domain verified (assetlinks.json) → species detail
  └── otherwise → page on the site (scripts/build-species-pages.js, generated on deploy)
        └── "Abrir no app" (Android) → app, or Google Play with referrer=species={id}
              └── first run: sharedLinkService reads the opening URL, then the install referrer
```

The pages come from `scripts/species-data.json`: a species that exists only in Firestore gets the 404 page until it is added there. Android verifies the domain when the app is installed; check it with `adb shell pm get-app-links com.sobreirami.asfabelhasdobrasil`.

---

## Theme

```
ThemeContext
  themePreference: 'light' | 'dark' | 'auto'   ← persisted via preferencesService
  'auto' → reads useColorScheme() from system

Components
  const colorScheme = useColorScheme()          ← from ThemeContext hook
  const colors = Colors[colorScheme]            ← from @/constants/theme
```

---

## Language

```
LanguageContext
  language: 'pt-BR' | 'en' | 'es'  ← persisted via languageService
  t: TranslationObject               ← full string table for active locale

Components
  const { t } = useLanguage()
  t.home.filters, t.species.title, …
```

---

## Species detail lifecycle

```
HomeScreen
  └── SpeciesCard (thumbnail)
        └── onPress → router.push('/species/{id}')
              └── SpeciesDetailScreen
                    ├── useSpecies() catalog    ← fetchSpeciesById(id) only when missing from it
                    ├── PhotoCarousel           ← photoGallery[]
                    ├── tag press
                    │     └── setPendingTagFilter(tag)
                    │           └── router.dismissTo('/(tabs)')
                    │                 └── HomeScreen useFocusEffect applies tag filter
                    └── ReportModal (bottom sheet)
                          └── addDoc(collection 'reports'), …
```

---

## Favorites (not in use)

`favoritesService` stores whole `Species` objects under `@asf_favorites`. Only the unreachable `(tabs)/preferences.tsx` imports it, so no user can add a favorite today. A favorites feature should store ids instead, so favorites follow catalog updates.
