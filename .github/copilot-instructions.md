This repository is an Expo (React Native) app using the App Router (file-based routing) and a small, opinionated component/theme structure.

Quick context
- Project type: Expo (React Native) created with create-expo-app. Start with `npm install` and `npx expo start` (see `README.md`).
- File-based routing: the `app/` folder is the source of truth for screens and routes (example: `app/details/[name].tsx` maps to `/details/:name`).
- The app is themed with `@react-navigation/native` Theme objects in `constants/theme.ts` and a `use-theme-color` hook in `hooks/`.

What an AI coding agent should prioritize
- Preserve the file-based routing and parameter conventions. When adding screens, place them under `app/` and use dynamic segments like `[id].tsx` for params.
- Reuse `ThemedText` and `use-theme-color` for color-aware text. See `components/themed-text.tsx` and `hooks/use-theme-color.ts`.
- Keep UIPatterns consistent: small, focused components live in `components/` (examples: `pokeloading.tsx`, `ball.tsx`). Follow the existing prop patterns (lightweight, typed with TS where appropriate).
- Theme changes should be applied through `constants/theme.ts` so both web and native fonts/colors remain consistent.

API & data patterns
- The app expects an internal API at `http://127.0.0.1:3000/pokedex/:name` (see `app/details/[name].tsx`). When adding or changing data shapes, update usages that read `result.imagens.front.default`, `result.characteristics.{height,weight}`, and `result.types`.
- Network calls use `axios` directly in screens. Keep calls small and add error handling and loading states (the project already uses `PokeLoading` for spinner behavior).

Code conventions & pitfalls
- TypeScript: the repo uses TSX files and lightweight `any` in some places (e.g. `useState<any>` in `app/details/[name].tsx`). Prefer adding narrow interfaces for API responses, but keep changes incremental.
- Styling: styles are inline via `StyleSheet.create`. The code sometimes uses web-only CSS props (e.g., `boxShadow`) — keep cross-platform compatibility in mind. Prefer RN-friendly shadow alternatives for iOS/Android when necessary.
- Images: remote URIs are used (see `pokeloading.tsx`). Ensure `Image` `source={{uri: ...}}` usage is guarded for null/undefined.

Files and locations of interest (examples)
- `app/` — routing and screens, e.g. `app/details/[name].tsx` (dynamic route and axios call)
- `components/` — small UI primitives: `pokeloading.tsx`, `ball.tsx`, `themed-text.tsx`
- `constants/theme.ts` — theme objects for dark/default and web font stack
- `hooks/` — `use-theme-color.ts` and platform-specific hooks (e.g., `use-color-scheme.web.ts`)
- `README.md` — standard Expo start instructions

Developer workflows
- Local dev: `npm install` then `npx expo start`. Use Expo dev tools to open simulators or Expo Go.
- Reset starter project: `npm run reset-project` (defined by create-expo-app templates; check `package.json` if changed).

Testing and checks
- This project doesn't include a test harness. Small changes should be validated by running the app in Expo locally.
- Watch for TypeScript gaps introduced by narrowing `any` types — run `tsc` if adding stricter types.

If you modify or add routes
- Update the `app/` directory only. Use dynamic segment naming consistent with existing routes (e.g., `[name].tsx`). When reading params use `useLocalSearchParams()` from `expo-router`.

When adding features that call the API
- Mirror existing response shapes or add an adapter layer in the screen to map external fields to the UI model.

When opening a PR
- Keep changes small and focused. Link to a running Expo screenshot or short notes about route changes.

If something in this file is outdated or you need additional coverage (tests, linting, CI), ask the repo owner for the preferred workflow before adding CI or test runners.

Examples (copy/paste ready)
- Read route param in a screen: `const { name } = useLocalSearchParams();` (see `app/details/[name].tsx`).
- Use theme colors: `const { colors } = useTheme();` then `style={{ backgroundColor: colors.card }}`.

End of file — If you'd like, I can iterate and include typed API interfaces or add a short developer checklist for PRs.
