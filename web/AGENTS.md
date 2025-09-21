# AGENTS.md (Web Frontend — React 19 + TypeScript + Tailwind)

This document specializes the high‑level engineering contract defined in `../AGENTS.md` for the React 19 web application under `web/`. Treat this as an operational playbook for contributors and AI agents.

## 0. Scope & Alignment

- Inherits governance, safety, and communication standards from the root `../AGENTS.md`.
- Focus: Authoring **idiomatic React 19 + TypeScript** UI with **TailwindCSS 4** for styling, **Vite** toolchain, **ESLint 9** for static analysis.
- Target outcomes: Accessible, performant, testable, maintainable components with clear boundaries and minimal unintended side effects.

---

## 1. Architectural Conventions

### 1.1 Directory Layout (current / proposed incremental)

```text
src/
  assets/              # Static assets (SVG, images) – prefer SVG React components when feasible
  components/          # Reusable presentational & headless UI pieces
  features/            # Feature slices (domain-specific UI + hooks + subcomponents)
  types/               # Shared TypeScript types/interfaces
  App.tsx              # Root app composition
  main.tsx             # Entry point (hydrate / createRoot)
```

Adopt gradually—do not create empty folders prematurely.

### 1.2 Component Categories

| Type                | Purpose                             | Rules                                                         |
| ------------------- | ----------------------------------- | ------------------------------------------------------------- |
| Presentational      | Render-only, style + layout         | No data fetch, no side-effects, deterministic props→UI        |
| Container / Feature | Domain-specific logic + composition | May fetch or trigger actions; isolate side-effects            |
| Hook (`useX`)       | Encapsulate reusable state/effects  | Must start with `use`, return stable API, document invariants |
| Utility             | Pure functions                      | No React imports; unit-testable                               |

### 1.3 State Strategy

Prefer the **smallest responsible scope**:

1. Local component state (via `useState`, `useReducer`).
2. Derived memoized values (`useMemo`).
3. URL / search params for shareable state.
4. Server mutations via **React 19 Actions** (progressive adoption).
5. Introduce external state libs only when: a) Cross-cutting >3 independent feature areas need the same live mutable data OR b) Performance profiling justifies it.

### 1.4 Data Flow & React 19 Actions

Use **Server / async Actions** (if backend integration added) to simplify form handling and mutations. Co-locate action definitions near feature boundaries (e.g., `features/todos/actions.ts`). Until backend exists, design forms to degrade gracefully (client-only optimistic patterns using `useOptimistic`).

---

\n## 2. React 19 Feature Usage Guidelines

| Feature             | When to Use                                                      | Pattern                                                        |
| ------------------- | ---------------------------------------------------------------- | -------------------------------------------------------------- |
| `useActionState`    | Form submissions needing progressive UI + result state           | Wrap form submit; ensures single-flight logic                  |
| `useFormStatus`     | Show pending / disabled state inside nested form elements        | Avoid lifting pending flags manually                           |
| `useOptimistic`     | Instant UI feedback for mutations                                | Reset on action resolution; ensure idempotent optimistic patch |
| Improved `Suspense` | Async component boundaries (code-split, data if using RSC later) | Keep fallbacks lightweight and accessible                      |
| Asset Loading Hints | Preload critical fonts/images                                    | Use `<link rel="preload" ...>` in `index.html` or head manager |
| Document Metadata   | Manage titles/meta per route (future routing)                    | Centralize in a metadata utility function                      |
| Ref as Prop         | Pass refs through component boundaries                           | Only forward when necessary to avoid overexposure              |

### 2.1 Suspense Boundaries

- Wrap feature-level lazy routes/components.
- Provide skeletons (not spinners) when feasible.
- Avoid nesting >2 deep unless profiling shows necessity.

### 2.2 Concurrent UI Patterns

- Keep renders pure; avoid deriving state inside render that can be memoized.
- Use `startTransition` sparingly for non-blocking state updates triggered by user intent not requiring immediate visual sync.

### 2.3 Error Handling

- Use an `ErrorBoundary` component per feature cluster.
- Provide user-actionable messages; log technical metadata separately (future observability integration point).

---

## 3. TypeScript Conventions

- `strict` mode should remain enabled (confirm in `tsconfig` – add if missing in future edits).
- Prefer `type` aliases over `interface` unless interface extension / declaration merging is required.
- Avoid `any`. Use `unknown` + type narrowing when needed.
- Props definitions: colocate with component file, export only if reused.
- Discriminated unions for variant-heavy components (e.g., Button variants).
- Utility types live in `src/types` or `src/lib` if function-based.
- Use exhaustive `switch` with `never` checks for union guards.
- Keep public component prop surfaces minimal; expose stable controlled/uncontrolled patterns where relevant.

Example pattern:

```tsx
type ButtonVariant = "primary" | "secondary" | "ghost";

type ButtonProps = {
  variant?: ButtonVariant;
  disabled?: boolean;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

export function Button({
  variant = "primary",
  disabled,
  className,
  ...rest
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus:outline-none focus-visible:ring disabled:opacity-50 disabled:pointer-events-none";
  const styles: Record<ButtonVariant, string> = {
    primary:
      "bg-blue-600 text-white hover:bg-blue-500 focus-visible:ring-blue-600/50",
    secondary:
      "bg-neutral-200 text-neutral-900 hover:bg-neutral-300 focus-visible:ring-neutral-400/50 dark:bg-neutral-700 dark:text-neutral-100 dark:hover:bg-neutral-600",
    ghost: "hover:bg-neutral-100 dark:hover:bg-neutral-800",
  };
  return (
    <button
      data-variant={variant}
      className={[base, styles[variant], className].filter(Boolean).join(" ")}
      disabled={disabled}
      {...rest}
    />
  );
}
```

---

## 4. TailwindCSS 4 Guidelines

- Favor **composition** over deep custom classes; avoid creating new semantic class names when utility composition suffices.
- Extend only when repeating 5+ identical utility groups (use `@apply` inside `@layer components`).
- Dark mode: rely on `class` strategy; toggle at `<html>` root (future theme hook can flip the class).
- Spacing scale: stick to Tailwind defaults; only extend after 3+ legitimate spacing collisions.
- Typography: use Tailwind presets; custom font loading via `index.html` `<link rel="preload">` + `font-display: swap`.
- Avoid arbitrary values unless: a) design token not yet codified, b) transient experiment flagged with `TODO(tokenize)` comment.

### 4.1 Layer Example

```css
/* src/index.css */
@layer components {
  .btn-icon {
    @apply inline-flex items-center justify-center rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-800;
  }
}
```

---

## 5. ESLint & Static Quality

Enforce via script: `npm run lint`.

Recommended rule ethos:

- Treat all warnings as debt; aim for 0 warnings.
- Enable `react-hooks/exhaustive-deps`; intentionally skipped deps must be commented with rationale.
- Disallow unused exports (tree-shaking clarity).
- Prefer named exports; default exports only for single-file entry patterns (e.g., `App.tsx`).

Pre-commit (future): add simple lint + type check task (e.g., with a Git hook / lint-staged) once repository grows.

---

## 6. Performance Playbook

| Concern         | Tactic                                                                                                              |
| --------------- | ------------------------------------------------------------------------------------------------------------------- |
| Over-render     | Memoize unstable callbacks with `useCallback` only when proven via profiler; prefer deriving values outside render. |
| Large bundle    | Lazy-load feature routes/components via `React.lazy`; avoid premature micro-splitting.                              |
| Image weight    | Use modern formats (SVG, AVIF/WEBP), provide explicit `width/height`.                                               |
| Layout shift    | Always size containers; avoid injecting content above fold after load.                                              |
| Expensive lists | Window only when > ~100 visible rows (introduce virtualization later if needed).                                    |

Profiling workflow (future): Use React DevTools Profiler + Vite bundle visualizer plugin when bundle size becomes a concern.

---

## 7. Accessibility (a11y)

- Every interactive element must be a native semantic element (`<button>`, `<a>` with `href`) unless justified.
- Form controls require associated labels.
- Color contrast ≥ WCAG AA; test dark & light themes.
- Manage focus order explicitly after navigational UI changes.
- Avoid `aria-*` unless enhancing already-semantic markup.

Testing (future): integrate `@testing-library/react` and use `getByRole` queries first.

---

## 8. Testing Strategy (Incremental Adoption)

Current repo has no test harness—when introducing:

1. Add `vitest` + `@testing-library/react`.
2. Co-locate tests as `ComponentName.test.tsx` adjacent to source.
3. Minimum coverage targets only after baseline suite exists.
4. Critical categories: pure utilities → hooks → components (a11y roles) → user flows.

Example minimal test (future):

```tsx
import { render, screen } from "@testing-library/react";
import { Button } from "./Button";

it("renders primary button by default", () => {
  render(<Button>Save</Button>);
  const btn = screen.getByRole("button", { name: /save/i });
  expect(btn).toHaveAttribute("data-variant", "primary");
});
```

---

## 9. Error & Loading UX Patterns

- Use inline skeletons over global spinners.
- For recoverable errors: show contextual message with retry action button.
- For irrecoverable: escalate to route-level ErrorBoundary fallback.
- Preserve user input state across transient refetch errors.

---

## 10. Logging & Observability (Placeholder)

Not yet implemented. When added:

- Abstract logging behind a thin module (`lib/log.ts`) to allow swapping providers.
- Never log PII in client bundle.

---

## 11. Security & Privacy

- Avoid embedding secrets; rely on Vite env variables prefixed with `VITE_` (none present yet).
- Sanitize any HTML if dangerously setting inner HTML (avoid unless essential).
- Validate external data before rendering dynamic lists.

---

## 12. Contribution Workflow (Lightweight Phase)

1. Branch naming: `feat/<slug>`, `fix/<slug>`, `chore/<slug>`.
2. Keep PRs < 300 lines diff when possible; split otherwise.
3. Include BEFORE/AFTER screenshots or GIFs for UI changes.
4. Run `npm run build && npm run lint` locally before pushing.

---

## 13. AI Agent Guidance

When an AI agent makes changes:

- MUST reference this document and `../AGENTS.md` in rationale.
- Provide succinct diff summary + reasoning (avoid internal chain-of-thought).
- Avoid broad refactors without explicit user confirmation.
- Defer adding libraries unless a documented gap exists.

---

## 14. Deferred / Future Enhancements

- Add Vitest + Testing Library baseline.
- Introduce dark mode toggle component.
- Add route-level code splitting if routing introduced.
- Adopt React Server Components once backend boundary is defined.
- Add design tokens abstraction if Tailwind duplication emerges.

---

## 15. Compliance With Root Contract

This file operationalizes: safety gates, minimal planning steps, verification, and documentation as mandated by `../AGENTS.md`. On conflict, root contract supersedes.

---

## 16. Quick Checklist (PR Gate)

- [ ] Types: no `any` introduced
- [ ] Lint: no warnings / errors
- [ ] Styling: Tailwind utilities or justified layer abstraction
- [ ] Accessibility: roles / labels / contrast considered
- [ ] Performance: no obvious re-render pitfalls
- [ ] Tests (once harness exists): updated / added
- [ ] Docs: updated if public API changed

---

## 17. Appendix

### 17.1 Rationale for Tailwind Utility Bias

Keeps cognitive load low, avoids premature naming complexity, enables rapid design iteration.

### 17.2 Action vs Optimistic State Decision Matrix

| Scenario                              | Use Action | Use Optimistic    | Both |
| ------------------------------------- | ---------- | ----------------- | ---- |
| Pure client ephemeral                 | ✗          | ✓                 | ✗    |
| Server mutation w/ latency            | ✓          | ✓ (UI snappiness) | ✓    |
| Critical transactional (must confirm) | ✓          | ✗                 | ✗    |

### 17.3 Glossary

- RSC: React Server Components
- Action: React 19 async function used for form / mutation orchestration
- Suspense Boundary: Component catching pending async to show fallback

---

Maintainers: Keep this document **living**—update alongside material architectural or toolchain shifts.
