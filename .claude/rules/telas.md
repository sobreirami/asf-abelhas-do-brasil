---
paths:
  - 'src/app/**'
  - 'src/components/**'
  - 'src/locales/**'
  - 'src/constants/**'
---

# Telas, componentes e textos

- Texto novo: a mesma chave em `pt-BR.ts`, `en.ts` e `es.ts`. O teste `locales.test.ts` confere. Nada de texto solto no componente.
- Cor, espaço, fonte e raio vêm de `@/constants/theme`. Amarelo não serve de cor de texto em fundo claro, e texto sobre amarelo usa `colors.onPrimary`.
- Use `Button`, `Chip`, `EmptyState` e `ExternalLink` de `@/components/ui` antes de criar outro. Link para fora do app passa por `useOpenExternalLink`, que pede confirmação.
- Todo item tocável tem `accessibilityRole`, `accessibilityLabel` quando só tem ícone, `accessibilityState` quando é selecionável, pelo menos 44 pt e resposta visual ao toque.
- Tela com dados cobre quatro estados: carregando, vazio, erro sem internet e conteúdo.
- `useFocusEffect` recebe `useCallback`. Em Reanimated, use `sv.get()` e `sv.set()`, nunca `sv.value`. Gestos pela API de hooks do Gesture Handler 3.
- Lista horizontal com páginas mede a largura com `useWindowDimensions()` ou `onLayout`, nunca `width: '100%'`.
- `biomes.tsx` e `preferences.tsx` não têm aba. A tela de ajustes em uso é `src/app/settings.tsx`.

Detalhes: [docs/DESIGN.md](../../docs/DESIGN.md) e [docs/PATTERNS.md](../../docs/PATTERNS.md).
