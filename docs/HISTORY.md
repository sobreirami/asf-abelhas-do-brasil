# ASF Abelhas do Brasil — History

| When (2026) | What                                                                                                                        |
| ----------- | --------------------------------------------------------------------------------------------------------------------------- |
| Oct 26      | Expo SDK 56 → 58, React Native 0.88, Gesture Handler 3 ([PR 1](https://github.com/sobreirami/asf-abelhas-do-brasil/pull/1)) |
| Oct 29      | Catalog rewritten with real references and new species, 44 in total. `behavior` split into `temperament` and `sociality`    |
| Dec 22      | Whole catalog loaded and cached, translations finished, first tests and CI, validated error reports                         |
| Dec 22      | Site and privacy policy live. **1.0.0 on Google Play**                                                                      |
| Dec 22      | Species pages on the site. **1.1.0 on Google Play**, which opens the shared species after the introduction                  |
| Dec 22      | Agent setup: CLAUDE.md rewritten, `.claude/`, specs and new guides                                                          |

## Mistakes that taught something

### The app knew only part of the catalog

The gallery downloaded pages of 20 species, but search, filters and conservation numbers ran over what was already loaded, so results were wrong until everything had been scrolled.
**Lesson:** anything computed in memory needs the whole catalog.

### Offline looked like an empty catalog

Offline, Firestore's `getDocs` resolves with an empty list instead of failing, which would replace the cache with nothing.
**Lesson:** use `getDocsFromServer` / `getDocFromServer`, and never cache an empty download.

### The automatic language was always Portuguese

React Native stopped exposing native constants as properties of `NativeModules`, so the device language came back undefined and fell to the default without an error.
**Lesson:** read native constants through the typed module APIs, and test with the device in another language.

### Links opened the browser instead of the app

Android checks the domain when the app is installed. Installs made before Google's validator accepted the domain kept opening the browser until reinstalled.
**Lesson:** publish `assetlinks.json` before the version that depends on it.
