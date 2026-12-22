# ASF Abelhas do Brasil — Testing

## Automatic checks

```bash
npm run lint
npm run format:check
npm run type:check
npm test                     # all tests
npm test -- speciesFilters   # one file
```

`.github/workflows/ci.yml` runs the four on every push to `main` and on pull requests. It does not build or open the app.

| Test file                                          | Covers                                                           |
| -------------------------------------------------- | ---------------------------------------------------------------- |
| `src/utils/__tests__/speciesFilters.test.ts`       | Search without accents, filter combinations, active filter count |
| `src/utils/__tests__/speciesLink.test.ts`          | Species id from a shared link and from the install referrer      |
| `src/services/__tests__/catalog.test.ts`           | Download, order, cache kept on failure, 24-hour expiry, clearing |
| `src/services/__tests__/sharedLinkService.test.ts` | Link that opened the app, install referrer, timeout              |
| `src/locales/__tests__/locales.test.ts`            | The three locale files stay in step                              |

Screens have no automatic tests. Put new logic in `src/utils/` as a pure function and test it there.

## On the Android emulator

```bash
npm run android
```

Needs `ANDROID_HOME` and JDK 17 (see [SETUP.md](SETUP.md)). Useful commands:

```bash
adb exec-out screencap -p > screen.png                       # screenshot
adb shell am start -a android.intent.action.VIEW -d "https://asfabelhasdobrasil.com.br/species/jatai" com.sobreirami.asfabelhasdobrasil   # open a species link in the app
adb shell pm get-app-links com.sobreirami.asfabelhasdobrasil # is the domain verified?
adb shell pm clear com.sobreirami.asfabelhasdobrasil         # first run again: erases the app data on that emulator
```

- Debug builds on Android 17 ask to find nearby devices, to reach Metro. Release builds do not.
- `uiautomator dump` fails because of the continuous animations. Navigate with screenshots and `adb shell input tap`.
- Swipe carousels slowly (700 ms or more). Fast synthetic swipes count as taps.

### Release build

R8 shrinks release builds only, so a change in dependencies, plugins or native config must be checked in one:

```bash
npx expo run:android --variant release
```

## What to look at

- First run: splash, three slides, gallery.
- Gallery: search without accents, one biome, advanced filters, no results, pull to refresh.
- Species: photos, zoom, a tag that filters the gallery, share, report form (do not send test reports: they go to the production Firestore).
- Conservation: the numbers match the catalog.
- Airplane mode, with and without a saved catalog.
- Light and dark themes; Portuguese, English and Spanish, with no text cut.

## Only testable from Google Play

The install referrer (link → store → install → species) exists only for installs made through the store:

1. Uninstall the app.
2. On the phone, open `https://asfabelhasdobrasil.com.br/species/jatai` and tap "Abrir no app".
3. Install from the store page and tap "Open" there.
4. Finish the introduction. The app must land on Jataí.
