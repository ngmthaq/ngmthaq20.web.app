# Coding Conventions

## Project Structure

```
src/
├── pages/                    # One folder per route (feature-based)
│   ├── __root.tsx            # Root layout (Outlet only)
│   ├── index.tsx             # Home page, tool list (eager)
│   ├── resume/index.lazy.tsx # Resume page (no layout)
│   └── _tools/
│       ├── route.tsx         # Pathless layout with AppShell
│       └── <tool-name>/index.lazy.tsx
├── components/               # Shared layout: AppShell, ToolPageLayout
├── helpers/                  # Small shared utils (e.g. copy.ts)
├── hooks/                    # Shared React hooks (e.g. useDebouncedValue.ts)
├── router/                   # Router instance + routeTree.gen.ts (generated, do not edit)
└── styles/                   # Bootstrap variables and global SCSS
public/                       # Static assets
```

## Formatting (Prettier)

- Single quotes, also in JSX. Semicolons required. Trailing commas everywhere.
- 2-space indent, 100-character lines, LF line endings.
- No parentheses for a single arrow argument: `x => x`.

## Naming

| Target                | Rule                              | Example                  |
| --------------------- | --------------------------------- | ------------------------ |
| Folders               | `kebab-case`                      | `mock-data-generator/`   |
| Page files            | `index.tsx` / `index.lazy.tsx`    | `index.lazy.tsx`         |
| Components            | `PascalCase` function declaration | `RouteComponent`         |
| Types                 | `PascalCase`, prefer `type`       | `type Field = { … }`     |
| Variables / functions | `camelCase`                       | `addField`               |
| Hooks                 | `use` prefix                      | `useResume`              |

## Imports (ESLint `import/order`)

- Groups in order: builtin → external → internal → parent (`../`) → sibling (`./`).
- A blank line between groups. Sort A–Z inside each group.
- Use `import type` for type-only imports (`verbatimModuleSyntax` is on).

## Route Pattern

- Export is always `Route`. The component is always `RouteComponent` (not default-exported).
- Use `createLazyFileRoute('/name/')` for every page except the home page (`createFileRoute('/')`).
- A new tool page goes in `src/pages/_tools/<kebab-case-name>/index.lazy.tsx` and is added to the list in `src/pages/index.tsx`.

## UI & Styling

- Bootstrap 5 utility classes first. react-bootstrap components (`Container`, `Card`, `Form`, `Button`, `Table`, `Alert`, `Spinner`).
- Icons: `<i className='bi bi-*' />`.
- SCSS only for global variables and a few global classes (`src/styles/`). Inline `style` only for one-off layout.
- Errors: `<Alert variant='danger'>`. Empty states: `text-muted`.

## State

- Local React state only (`useState`, `useMemo`, `useEffect`, `useRef`). No global store.
- Keep the logic in the page file unless two pages share it (then move it to `src/helpers/` or `src/components/`).

## TypeScript

- Strict mode with `noUnusedLocals`, `noUnusedParameters`, `erasableSyntaxOnly` (no `enum`, no parameter properties).
- No `any` unless a library forces it.

## Error Handling

- Validate input in the component and show the error with conditional rendering.
- Catch failed network / Firebase calls and show a message. Never leave a spinner running forever.

## Testing & Checks

- Skip-Testing: no automated tests.
- Before a commit: `yarn build` must pass (tsc + Vite). `yarn lint` (writes fixes).
- Husky `pre-commit` runs lint-staged (`eslint .`).
