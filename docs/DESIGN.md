# ASF Abelhas do Brasil — Design System

Single source of truth for colors, typography, spacing, and shared UI components.
All tokens live in `src/constants/theme.ts`. Never hardcode values — always use tokens.

---

## Color tokens

Import: `import { Colors } from '@/constants/theme'`
Usage: `const colors = Colors[colorScheme ?? 'light']`

### Light theme

| Token                        | Hex                     | Use                                                                        |
| ---------------------------- | ----------------------- | -------------------------------------------------------------------------- |
| `colors.text`                | `#2C3E35`               | All body text, headings                                                    |
| `colors.background`          | `#FFFFFF`               | Screen backgrounds                                                         |
| `colors.backgroundSecondary` | `#FFFEF5`               | Subtle off-white sections                                                  |
| `colors.card`                | `#FFFFFF`               | Card / surface backgrounds                                                 |
| `colors.primary`             | `#F5B800`               | Brand yellow — buttons, active indicators                                  |
| `colors.onPrimary`           | `#2C3E35`               | Text **on top of** primary yellow — never use white on yellow (fails WCAG) |
| `colors.secondary`           | `#6B8E23`               | Accent green — icons, secondary actions                                    |
| `colors.accent`              | `#FF9500`               | Orange — tertiary accent                                                   |
| `colors.success`             | `#4CAF50`               | Success states                                                             |
| `colors.warning`             | `#FFC107`               | Warning states                                                             |
| `colors.error`               | `#F44336`               | Error states, danger actions                                               |
| `colors.icon`                | `#5F7161`               | Icons, secondary/muted text                                                |
| `colors.border`              | `#E0E5DE`               | Dividers, input borders, chip borders                                      |
| `colors.tabIconDefault`      | `#8B9A8F`               | Inactive tab icons                                                         |
| `colors.tabIconSelected`     | `#F5B800`               | Active tab icon                                                            |
| `colors.cardBlur`            | `rgba(255,255,255,0.8)` | Glass/blur overlays                                                        |
| `colors.shadow`              | `rgba(0,0,0,0.1)`       | Drop shadow color                                                          |
| `colors.surfaceElevated`     | `#F5F5EE`               | Raised surfaces inside a screen — tiles, round buttons                     |
| `colors.textMuted`           | `#5F7161`               | Secondary text                                                             |
| `colors.textFaint`           | `#8B9A8F`               | Least important text — below AA, never for content people must read        |

### Dark theme

| Token                        | Hex                      | Use                                                                 |
| ---------------------------- | ------------------------ | ------------------------------------------------------------------- |
| `colors.text`                | `#EEF3E6`                | All body text, headings                                             |
| `colors.background`          | `#11150E`                | Screen backgrounds                                                  |
| `colors.backgroundSecondary` | `#1A1F15`                | Subtle dark sections                                                |
| `colors.card`                | `#1A1F15`                | Card / surface backgrounds                                          |
| `colors.primary`             | `#FFC53D`                | Brand gold — buttons, active indicators                             |
| `colors.onPrimary`           | `#1B1F0E`                | Text **on top of** primary gold — never use white on yellow         |
| `colors.secondary`           | `#A8CE6C`                | Accent green (lighter for dark bg)                                  |
| `colors.accent`              | `#FF9F45`                | Orange accent                                                       |
| `colors.success`             | `#6FCF73`                | Success states                                                      |
| `colors.warning`             | `#FFCB4D`                | Warning states                                                      |
| `colors.error`               | `#F0726A`                | Error states                                                        |
| `colors.icon`                | `#9EAB90`                | Icons, secondary/muted text                                         |
| `colors.border`              | `#333D2A`                | Dividers, input borders, chip borders                               |
| `colors.tabIconDefault`      | `#6F7C63`                | Inactive tab icons                                                  |
| `colors.tabIconSelected`     | `#FFC53D`                | Active tab icon                                                     |
| `colors.cardBlur`            | `rgba(26, 31, 21, 0.85)` | Glass/blur overlays                                                 |
| `colors.shadow`              | `rgba(0, 0, 0, 0.4)`     | Drop shadow color                                                   |
| `colors.surfaceElevated`     | `#232A1C`                | Raised surfaces inside a screen — tiles, round buttons              |
| `colors.textMuted`           | `#9EAB90`                | Secondary text                                                      |
| `colors.textFaint`           | `#6F7C63`                | Least important text — below AA, never for content people must read |

### Contrast audit (WCAG 2.1)

| Pair                                         | Ratio       | AA normal | AA large | Notes                                          |
| -------------------------------------------- | ----------- | --------- | -------- | ---------------------------------------------- |
| `text` on `background` (light)               | 11.37       | ✅        | ✅       | Excellent                                      |
| `text` on `background` (dark)                | 16.35       | ✅        | ✅       | Excellent                                      |
| `icon` / `textMuted` on `background` (light) | 5.22        | ✅        | ✅       | Good                                           |
| `icon` / `textMuted` on `background` (dark)  | 7.63        | ✅        | ✅       | Excellent                                      |
| `textFaint` on `background` (light)          | 2.95        | ❌        | ❌       | Decorative text only                           |
| `textFaint` on `background` (dark)           | 4.17        | ❌        | ✅       | Large text only                                |
| `primary` text on `background` (light)       | 1.79        | ❌        | ❌       | **Never use yellow as text on white**          |
| `primary` text on `background` (dark)        | 11.70       | ✅        | ✅       | Fine in the dark theme                         |
| `onPrimary` on `primary` (light)             | 6.35        | ✅        | ✅       | Use for button/chip text on yellow             |
| `onPrimary` on `primary` (dark)              | 10.65       | ✅        | ✅       | Use for button/chip text on gold               |
| White on `primary` (light or dark)           | 1.58–1.79   | ❌        | ❌       | **Never use white text on yellow/gold**        |
| White on `success` (light)                   | 2.78        | ❌        | ❌       | Use dark text on success badges                |
| White on `warning` (light)                   | 1.63        | ❌        | ❌       | Use dark text on warning badges                |
| White on `accent` (light)                    | 2.20        | ❌        | ❌       | Use dark text                                  |
| White on `error` (light / dark)              | 3.68 / 2.87 | ❌        | ⚠️       | Large/bold text passes only in the light theme |
| White on `secondary` (light)                 | 3.81        | ❌        | ✅       | Large/bold text only                           |

> **Rule:** yellow and gold backgrounds (`primary`, `warning`) always need dark text (`onPrimary` or `text`).
> White text is only safe on `secondary` and `error` in the light theme, at bold/large sizes.

---

## `onPrimary` token

`onPrimary` is defined in `Colors` and must be used whenever text or icons appear on a `primary`-colored background:

```ts
const colors = Colors[colorScheme ?? 'light'];
// ✅ correct
<Text style={{ color: colors.onPrimary }}>Aplicar</Text>

// ❌ wrong — white on yellow fails WCAG (ratio 1.58–1.79)
<Text style={{ color: '#FFFFFF' }}>Aplicar</Text>
```

---

## Typography

Import: `import { FontSize, FontWeight } from '@/constants/theme'`

| Token              | Value | Use                                    |
| ------------------ | ----- | -------------------------------------- |
| `FontSize.xs`      | 12    | Captions, badges, fine print           |
| `FontSize.sm`      | 14    | Secondary text, chip labels, subtitles |
| `FontSize.md`      | 16    | Body text (default)                    |
| `FontSize.lg`      | 18    | Emphasized body, card titles           |
| `FontSize.xl`      | 20    | Section headings                       |
| `FontSize.xxl`     | 24    | Screen section titles                  |
| `FontSize.xxxl`    | 32    | Screen titles                          |
| `FontSize.display` | 40    | Hero / large display text              |

| Token                 | Value   | Use                        |
| --------------------- | ------- | -------------------------- |
| `FontWeight.regular`  | `'400'` | Body text                  |
| `FontWeight.medium`   | `'500'` | Labels, secondary emphasis |
| `FontWeight.semibold` | `'600'` | Buttons, field labels      |
| `FontWeight.bold`     | `'700'` | Headings, titles           |

---

## Spacing

Import: `import { Spacing } from '@/constants/theme'`

| Token         | Value | Common use                              |
| ------------- | ----- | --------------------------------------- |
| `Spacing.xs`  | 4     | Internal micro gaps, icon-text gap      |
| `Spacing.sm`  | 8     | Chip padding, small gaps                |
| `Spacing.md`  | 16    | Default padding, section gaps           |
| `Spacing.lg`  | 24    | Screen horizontal padding, card padding |
| `Spacing.xl`  | 32    | Large vertical gaps                     |
| `Spacing.xxl` | 48    | Section separators                      |

---

## Border radius

Import: `import { BorderRadius } from '@/constants/theme'`

| Token               | Value | Use                       |
| ------------------- | ----- | ------------------------- |
| `BorderRadius.sm`   | 8     | Badges, small elements    |
| `BorderRadius.md`   | 12    | Buttons, inputs, cards    |
| `BorderRadius.lg`   | 16    | Modal panels, large cards |
| `BorderRadius.xl`   | 24    | Bottom sheets             |
| `BorderRadius.full` | 9999  | Pills (chips, tags)       |

---

## Shadows

Import: `import { Shadows } from '@/constants/theme'`

Spread with `...Shadows.sm` (or `md`, `lg`) on a `View` style:

```ts
<View style={[styles.card, { backgroundColor: colors.card }, Shadows.md]} />
```

| Token        | Elevation | Use                     |
| ------------ | --------- | ----------------------- |
| `Shadows.sm` | 2         | Cards, chips            |
| `Shadows.md` | 4         | Modals, active cards    |
| `Shadows.lg` | 8         | Bottom sheets, overlays |

---

## Shared UI Components

All live in `src/components/ui/` and are exported from `src/components/ui/index.ts`.

---

### `Button`

**File:** `src/components/ui/Button.tsx`

A themed, animated button with press feedback (scale + opacity). Handles the `onPrimary` contrast rule automatically.

```tsx
import { Button } from '@/components/ui';

// Primary (filled yellow)
<Button label="Aplicar filtros" onPress={handleApply} />

// Secondary (outlined)
<Button label="Limpar" onPress={handleClear} variant="secondary" />

// Danger
<Button label="Excluir conta" onPress={handleDelete} variant="danger" />

// Full width
<Button label="Começar" onPress={handleStart} fullWidth />

// With icon
<Button label="Próximo" onPress={handleNext} iconRight="arrow-forward" />
```

**Props:**

| Prop        | Type                                   | Default     | Description                |
| ----------- | -------------------------------------- | ----------- | -------------------------- |
| `label`     | `string`                               | required    | Button text                |
| `onPress`   | `() => void`                           | required    | Press handler              |
| `variant`   | `'primary' \| 'secondary' \| 'danger'` | `'primary'` | Visual style               |
| `size`      | `'sm' \| 'md' \| 'lg'`                 | `'md'`      | Height/padding             |
| `fullWidth` | `boolean`                              | `false`     | Stretch to container width |
| `iconLeft`  | `IoniconName`                          | —           | Icon before label          |
| `iconRight` | `IoniconName`                          | —           | Icon after label           |
| `disabled`  | `boolean`                              | `false`     | Disabled state             |
| `loading`   | `boolean`                              | `false`     | Shows activity indicator   |

**Press interaction:** scales to `0.96` on press with 100ms spring, returns to `1.0` on release.

---

### `Chip`

**File:** `src/components/ui/Chip.tsx`

A selectable pill used for filters and tags. Handles selected/unselected state with accessible roles and press animation.

```tsx
import { Chip } from '@/components/ui';

// Selectable filter chip
<Chip
  label="Cerrado"
  selected={selectedBiomes.includes('Cerrado')}
  onPress={() => toggleBiome('Cerrado')}
/>

// Tag chip (non-selectable, navigates on press)
<Chip label="#meliponicultura" onPress={handleTagPress} />

// Chip with custom prefix
<Chip label="meliponicultura" prefix="#" onPress={handleTagPress} />
```

**Props:**

| Prop       | Type         | Default  | Description                          |
| ---------- | ------------ | -------- | ------------------------------------ |
| `label`    | `string`     | required | Chip text                            |
| `onPress`  | `() => void` | required | Press handler                        |
| `selected` | `boolean`    | `false`  | Selected/active state                |
| `prefix`   | `string`     | —        | Text prepended to label (e.g. `'#'`) |
| `disabled` | `boolean`    | `false`  | Disabled state                       |

**States:**

- **Unselected:** `colors.card` background, `colors.border` border, `colors.text` text
- **Selected:** `colors.primary` background, `colors.primary` border, `colors.onPrimary` text (fixes contrast)
- **Pressed:** scales to `0.94` with opacity `0.8`

**Accessibility:** `accessibilityRole="button"`, `accessibilityState={{ selected }}`.

---

### `Badge`

**File:** `src/components/ui/Badge.tsx` _(planned)_

Conservation status badge used in `SpeciesCard`.

```tsx
<Badge label="Vulnerável" color={colors.warning} />
```

Uses dark text (`#1B1F0E`) on light badge colors to ensure WCAG compliance.

---

### `InfoCard`

**File:** `src/components/ui/InfoCard.tsx` _(planned)_

Icon + label + value row used in the species detail screen.

```tsx
<InfoCard icon="resize" title={t.species.size} value="12 mm" />
```

---

## Rules for AI code generation

1. **Never hardcode colors.** Always `Colors[colorScheme ?? 'light'].tokenName`.
2. **Never hardcode spacing or font sizes.** Always `Spacing.x` or `FontSize.x`.
3. **Yellow/gold backgrounds need dark text.** `colors.onPrimary`, not `'#FFFFFF'`.
4. **Chip selected state:** `colors.primary` bg + `colors.onPrimary` text, not primary text on light bg.
5. **Button primary text:** `colors.onPrimary`, not white.
6. **All interactive elements** need `accessibilityLabel` and `accessibilityRole`.
7. **Selectable elements** need `accessibilityState={{ selected: boolean }}`.
8. **Touch targets** must be ≥ 44pt — use `minHeight: 44` on pressable containers.
9. **Use `Chip` from `@/components/ui`** for any pill/tag/filter element.
10. **Use `Button` from `@/components/ui`** for any action button.
11. **Press feedback is mandatory** — use the animated components, never bare `View`-wrapped `Pressable` without visual feedback.
