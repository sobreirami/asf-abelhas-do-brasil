# ASF Abelhas do Brasil — Improvements

Known issues and planned work, ordered by priority.

---

## Store release

Version 1.0.0 has been on [Google Play](https://play.google.com/store/apps/details?id=com.sobreirami.asfabelhasdobrasil) since 2026-12-22.

- **`web/.well-known/apple-app-site-association`** — holds a placeholder (Apple Team ID); needed only for the iOS release.
- **Play Console recommendations** — deprecated edge-to-edge APIs, and R8 optimization to reduce memory use.

---

## Important

- **Unreachable screens** — `(tabs)/biomes.tsx` and `(tabs)/preferences.tsx` have no tab. Link or remove them. `preferences.tsx` duplicates `settings.tsx` and is the last user of `src/styles/`, `components/preferences/` and `favoritesService`.
- **Unused components** — `SearchBar`, `FilterBar`, `CustomHeader`, `ParallaxScrollView`, `ThemedText`, `ThemedView`, `ImportanceCard`.
- **Contrast** — `colors.primary` is still used as text on light backgrounds (links in the gallery and conservation tabs).
- **Species content is Portuguese only** — the interface is translated, the catalog is not.
- **Report form offline** — `addDoc` waits for the network, so the button keeps loading until the connection returns.
- **Expo SDK 59** — in beta in December 2026, stable planned for early January 2027.

---

## Quality

- **Component tests** — unit tests cover filters, the catalog cache and locale keys; screens have none.
- **MMKV** — `storage.ts` is the swap point if AsyncStorage becomes a bottleneck.

---

## Future

| Item                      | Notes                                        |
| ------------------------- | -------------------------------------------- |
| Species comparison screen | Side-by-side two species                     |
| Favorites tab             | Surface favorited species in a dedicated tab |
| Push notifications        | "Species of the day"                         |
| Full-text search service  | Only needed beyond ~500 species              |
