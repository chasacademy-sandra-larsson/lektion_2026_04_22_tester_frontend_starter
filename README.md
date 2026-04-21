# Tipskalkylator — Lektion 2026-04-22

En React + Vite-app för att demonstrera testning med Vitest och React Testing Library.

## Kom igång

```bash
npm install
npm run dev
```

---

## Setup: Vitest + React Testing Library

### 1. Installera testbiblioteken

```bash
npm install -D vitest @testing-library/react @testing-library/jest-dom @testing-library/user-event jsdom
```

| Paket | Vad det ger dig |
|---|---|
| `vitest` | Test runner — kör tester, assertions, mocking |
| `@testing-library/react` | Renderar React-komponenter i tester (`render`, `screen`) |
| `@testing-library/jest-dom` | Extra matchers som `.toBeInTheDocument()` |
| `@testing-library/user-event` | Simulerar användarinteraktioner (`click`, `type`) |
| `jsdom` | Simulerad webbläsarmiljö (DOM utan riktig browser) |

### 2. Konfigurera Vitest

Öppna `vite.config.ts` och lägg till:

```ts
/// <reference types="vitest/config" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
  },
})
```

### 3. Fixa TypeScript-stöd

Öppna `tsconfig.node.json` och lägg till `"vitest/config"` i `types`-arrayen:

```json
"types": ["node", "vitest/config"]
```

### 4. Skapa setup-filen

Skapa filen `src/test/setup.ts`:

```ts
import '@testing-library/jest-dom/vitest'
```

### 5. Lägg till test-scripts i package.json

```json
"scripts": {
  "test": "vitest",
  "test:run": "vitest run"
}
```

| Script | Vad det gör |
|---|---|
| `npm test` | Startar watch mode — körs om automatiskt vid filändringar |
| `npm run test:run` | Kör alla tester en gång och avslutar |

### 6. Placera testfiler

```
src/
├── utils/
│   └── __tests__/
│       └── calculateTip.test.ts      ← Enhetstester
├── components/
│   └── __tests__/
│       └── TipCalculator.test.tsx    ← Komponenttester
```

---

## Dokumentation

| Paket | Docs |
|---|---|
| Vitest | https://vitest.dev/api/ |
| React Testing Library | https://testing-library.com/docs/react-testing-library/intro/ |
| User Event | https://testing-library.com/docs/user-event/intro |
| Jest-DOM matchers | https://github.com/testing-library/jest-dom |
