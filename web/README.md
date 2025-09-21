# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from "eslint-plugin-react-x";
import reactDom from "eslint-plugin-react-dom";

export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs["recommended-typescript"],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```

## Navigation System

This project has been extended with a simple client-side navigation setup using `react-router-dom` v7.

### Files Added

- `src/components/Navigation.tsx` – Responsive top navigation bar with brand, mobile hamburger, and accessible skip link.
- `src/pages/` – Page components: `Home`, `Product`, `Pricing`, `Contact`, `About`.

### Key Features

- Mobile collapse at the `md` breakpoint.
- Active link styling via `NavLink` (`text-blue-600 dark:text-blue-400` and subtle background on active).
- Accessible: includes a "Skip to Content" link (targets `#main-content` on Home page) and focus ring styles.
- Placeholder footer for easy extension.

### Adding a New Page

1. Create a new file under `src/pages/YourPage.tsx` exporting a component.
2. Import it and add a new `<Route>` in `src/main.tsx`.
3. Append an entry to the `navItems` array in `src/components/Navigation.tsx`.
4. (Optional) Add an `id="main-content"` to the primary `<main>` if you want skip-link support there.

### Changing the Breakpoint

Update the `hidden md:flex` and `md:hidden` utility classes in the `Navigation` component to another breakpoint (e.g. `lg`).

### Future Enhancements (Ideas)

- Dedicated 404 / Not Found route.
- Persistent layout component wrapping routes instead of defining everything in `main.tsx`.
- Route-based code splitting with `React.lazy` and `<Suspense>`.
- Active section highlighting on scroll (for long-form pages).

## Optional Navbar & App Enhancements

This section captures incremental improvements identified during the navigation refactor. Each item lists: Why (rationale / value) and How (concise implementation outline). Adopt selectively—avoid premature complexity.

### 1. Animated Active Link Indicator

**Why:** Improves orientation and perceived responsiveness; clearer than only color/background, especially in mixed light/dark schemes.

**How:**

1. Wrap link text in a span with `relative` parent.
2. Add pseudo underline element (e.g. `<span className="pointer-events-none absolute inset-x-2 -bottom-px h-0.5 bg-gradient-to-r from-blue-500 to-sky-400 scale-x-0 group-[.active]:scale-x-100 transition-transform origin-left" />`).
3. Use `NavLink` to apply an `.active` class (`className={({ isActive }) => isActive ? 'active …' : ''}`) and drive the scale transition.

### 2. Body Scroll Lock When Mobile Menu Open

**Why:** Prevents background content scrolling underneath the overlay improving focus and accessibility.

**How:**

1. In `Navbar`, watch `open` state via `useEffect`.
2. Toggle `document.body.style.overflow = 'hidden'` when `open` else reset.
3. Ensure cleanup on unmount.

### 3. Focus Trap Inside Mobile Menu

**Why:** Keeps keyboard users within the disclosure until closed; prevents accidental tabbing into page content below.

**How:**

1. Add first / last sentry focusable elements or use a tiny utility (avoid heavy deps initially).
2. On `Tab` key at end, cycle to first; on reverse at start, cycle to last.
3. Close on `Escape` key.

### 4. Extract Layout Component

**Why:** Centralizes shared chrome (navbar, footer, future alerts) and simplifies adding providers or boundaries (error / suspense) later.

**How:**

1. Create `src/components/Layout.tsx` with `<Navbar /> <main id="main-content"><Outlet /></main> <Footer />`.
2. Update routes: `<Route element={<Layout />}>` wrap child routes.
3. Move footer markup from `App.tsx` into `Layout`.

### 5. 404 Not Found Route

**Why:** Improves UX + SEO clarity; avoids silently rendering Home for unknown paths.

**How:**

1. Add `pages/NotFound.tsx` with user-friendly message + link home.
2. Replace catch-all route element with `<NotFound />`.

### 6. Code Splitting for Pages

**Why:** Reduces initial bundle for faster first paint as app grows.

**How:**

1. Replace static imports with `const Home = lazy(() => import('./pages/Home'));` etc.
2. Wrap `<Routes>` (or individual route `element`) with `<Suspense fallback={<SkeletonPage />}>`.
3. Add minimal skeleton / shimmer placeholder.

### 7. Theme (Dark / Light) Toggle

**Why:** Leverages existing dark classes; improves accessibility and user preference alignment.

**How:**

1. Store preference in `localStorage` (e.g. `theme=dark|light`).
2. On load, apply `document.documentElement.classList.toggle('dark', isDark)`.
3. Add small icon button in navbar (moon/sun) with `aria-pressed` state.

### 8. Accessible Underlay for Mobile Menu

**Why:** Visual separation and clearer modal-like state.

**How:**

1. Render a backdrop div behind the menu: `fixed inset-0 bg-black/30 backdrop-blur-sm md:hidden` when `open`.
2. Clicking backdrop closes menu.

### 9. Basic Test Harness (Vitest + Testing Library)

**Why:** Protects critical navigation accessibility & regression points; supports future component work.

**How:**

1. Install `vitest @testing-library/react @testing-library/user-event jsdom @testing-library/jest-dom`.
2. Add `setupTests.ts` (import `@testing-library/jest-dom`).
3. Write tests: skip link focus, mobile toggle open/close, active link sets `aria-current`.
4. Add `"test": "vitest"` script.

### 10. Scroll Position / Active Section Tracking (Long Pages)

**Why:** Enhances navigation for documentation or marketing pages with section anchors.

**How:**

1. Use `IntersectionObserver` to watch heading anchors (e.g., `[data-section]`).
2. Maintain current section id in state; apply active styling on corresponding nav item.
3. Debounce updates or threshold to reduce churn.

### 11. Performance Diagnostics Hook (Future)

**Why:** Identify re-render causes before app scales; proactive optimization.

**How:**

1. Create optional `useWhyDidYouRender` (dev-only) logging prop changes for critical components.
2. Gate behind `import.meta.env.DEV`.

### 12. Logging Abstraction Stub

**Why:** Provide a consistent interface before integrating real analytics or error tracking.

**How:**

1. Add `src/lib/log.ts` exporting `log.info / warn / error` delegating to `console` in dev.
2. Replace future `console.*` calls with wrapper—enables drop-in provider later.

### Adoption Guidance

- Prioritize user-visible UX (404, active indicator, theme toggle) before internal utilities (logging, performance hook).
- Batch related changes (Layout + 404 + code splitting) in one PR to avoid churn.
- Add tests alongside the first enhancement that introduces meaningful branching logic (focus trap or theme toggle).

---

This enhancements list aligns with the architectural and quality principles described in `AGENTS.md`—incremental, testable, and avoiding premature abstraction.

### Project Structure Note

This repository uses a single application located in the `web/` directory. All Node package installations should be executed from within `web/`:

```bash
cd web
npm install <package>
```

If you accidentally run `npm install` in the repository root, remove the unintended `package.json`, `package-lock.json`, and `node_modules/` there to avoid tooling confusion.
