---
name: saas-ui-redesign
description: Redesign a Vue 3 application's UI into a modern, polished SaaS-style interface with a vertical navigation sidebar on the left instead of a top nav bar, a consistent spacing and type scale built on CSS design tokens, and professional cards, tables, buttons and page headers. Use this skill whenever the user wants to modernize, restyle, refresh, or "make professional" a Vue 3 / Vite front end, move navigation from a top bar into a sidebar, add an app shell or side menu, make spacing consistent, or make the app look like Linear, Stripe, Vercel or a typical B2B dashboard, even if they don't say "SaaS" or "sidebar" explicitly.
---

# SaaS UI Redesign for Vue 3

Turn an existing Vue 3 app into a calm, modern SaaS interface: a left sidebar for navigation, a slim top bar for page context and user utilities, and a content area where every page shares the same spacing, type and surface styles.

The point is a visual and structural redesign, not a rewrite. Users of the app should find every page, filter, modal and action exactly where the redesign says it is, working exactly as before. Treat any change to data loading, API calls, routing paths or business logic as out of scope; if you notice bugs, list them in the final report instead of fixing them silently.

## Workflow

### 1. Discover before touching anything

Read enough of the app to answer these questions. Write the answers down briefly; they drive every later step.

- **Shell**: Which file renders the top nav and `<router-view>`? Usually `src/App.vue`, sometimes a `layouts/` component.
- **Routes**: Where is the router defined (`src/main.js`, `src/router/index.js`)? List each route path, its component, and the label currently shown in the nav. Note routes that exist but have no nav link, and nav links with hard-coded text.
- **Labels**: Is there i18n (`vue-i18n`, a `useI18n` composable, `locales/`)? If so, nav labels must keep coming from it. Reuse existing keys; add new keys to every locale file if you need them.
- **Global UI pieces**: Language switchers, profile menus, notification bells, global filter bars, modals mounted in the shell. Each one needs a new home in the layout (see step 3).
- **Styling approach**: Global `<style>` in `App.vue`, a `styles/` folder, Tailwind, a component library (Vuetify, PrimeVue, Element Plus, Naive UI)? Work with what's there. With Tailwind, express the tokens in `tailwind.config` rather than a CSS file. With a component library, theme the library instead of overriding its internals.
- **Existing brand**: Colors, fonts, logo already in use. Keep the brand recognizable: derive the palette from the existing primary and neutral colors rather than replacing them.
- **Project rules**: Read `CLAUDE.md` files (root and `client/`). They may fix a palette, ban emojis, or require that `.vue` edits go through a specific subagent. Project rules override the defaults in this skill. If a rule says to delegate `.vue` work to an agent, do the discovery and planning yourself, then hand that agent a precise brief per file (what to change, which tokens and classes to use) and review what comes back.
- **Baseline**: If the app can run, start it and take screenshots of each route at desktop width (1440px) before changing anything. These let you, and the user, compare before and after. Playwright (MCP tools or `npx playwright`) is ideal. Without it, an installed Chrome or Edge can capture a page headlessly, which is enough for static shots:

  ```
  <chrome-or-msedge> --headless=new --disable-gpu --hide-scrollbars --user-data-dir=<temp dir> --virtual-time-budget=5000 --window-size=1440,900 --screenshot=<file.png> <url>
  ```

  `--virtual-time-budget` gives the app time to fetch data before the capture. This can't click, so interactive states (an open drawer, an open modal) need Playwright. If neither is available, skip screenshots and say so.

### 2. Plan the design system

Read `references/design-system.md` now. It defines the spacing scale, type scale, color roles, radii, shadows and component specs this skill uses, and explains why each choice was made.

Then:

1. Copy `assets/tokens.css` into the app (e.g. `src/styles/tokens.css`) and import it once, before other styles, in the entry file (`main.js`/`main.ts`).
2. Adapt the color tokens to the brand you found in step 1. Keep the token names; change only values. Check that body text keeps at least 4.5:1 contrast on its background.
3. Decide where each global UI piece from step 1 goes. Defaults:
   - Logo/product name: top of the sidebar.
   - Primary navigation: sidebar, grouped if there are more than ~6 items.
   - Language switcher, profile menu, notifications: right side of the top bar. If the profile is the main account control, a sidebar footer also works; pick one place, not both.
   - Global filter bar: directly under the top bar, inside the content column, so it spans the content width rather than the whole window.
   - Page title: top bar, derived from the active route's label so it always matches the nav.

### 3. Build the app shell

Use `assets/AppSidebar.vue` as the starting point for the sidebar. It is written against the tokens and already handles active state, collapse, keyboard focus and the mobile drawer. Adapt its nav items to the routes from step 1, and replace its label lookup with the app's i18n if there is one.

The shell layout:

```
┌──────────┬───────────────────────────────────────┐
│          │ Top bar: page title      utilities    │
│ Sidebar  ├───────────────────────────────────────┤
│ 240px    │ Global filters (if any)               │
│          ├───────────────────────────────────────┤
│ logo     │                                       │
│ nav      │ Page content, max-width ~1440px,      │
│ ...      │ padded with --space-8 (desktop)       │
│ footer   │                                       │
└──────────┴───────────────────────────────────────┘
```

Rules that keep the shell solid:

- The sidebar is `position: sticky; top: 0; height: 100vh` (or fixed with a matching left offset on the content). The content column scrolls; the sidebar stays put.
- Use `<router-link>` for every item and rely on `router-link-active` / `router-link-exact-active` for the active state. Use exact matching for `/` so the home item isn't active everywhere. Add `aria-current="page"` (router-link does this for exact matches).
- Icons: inline SVG at 20px with `stroke="currentColor"`, so they inherit color states. Don't add an icon library unless the project already has one, and never use emojis as icons; they render inconsistently across platforms and look unprofessional.
- Responsive behavior: full sidebar at 1024px and up; collapsed 72px icon rail (labels as `title` tooltips) from 768px to 1023px; below 768px the sidebar becomes an off-canvas drawer opened by a menu button in the top bar, with a backdrop, closed on route change and on Escape.
- Remove the old top nav entirely once the sidebar is in place. Leaving both is confusing.
- Modals and toasts mounted in the shell stay mounted in the shell, outside the sidebar and content containers, so their positioning doesn't change.

### 4. Make every page consistent

The sidebar is only half of the redesign. The polish comes from every page using the same rhythm. Go through each routed view and its components and:

- **Replace magic numbers** in padding, margin and gap with spacing tokens. Round to the nearest step on the scale (e.g. `14px` becomes `var(--space-3)` or `var(--space-4)`, whichever is closer to the intent).
- **Page header**: every view starts with the same structure: title (or rely on the top bar title), optional one-line description, actions aligned right. Same spacing below it on every page.
- **Cards**: one card style (surface, 1px border, `--radius-lg`, `--shadow-sm`, `--space-6` padding). KPI tiles, chart containers and table wrappers all use it.
- **Tables**: one table style: muted uppercase header labels, comfortable row height, subtle row dividers, right-aligned numbers with tabular figures, hover highlight.
- **Buttons, inputs, selects, badges**: one style each, per the component specs in the reference. Status badges keep their semantic colors.
- **Grids**: KPI rows and card grids use CSS grid with `gap: var(--space-6)` and collapse to fewer columns at smaller widths.

Prefer moving shared styles into one global stylesheet (e.g. `src/styles/components.css`) with clear class names (`.card`, `.page-header`, `.data-table`, `.btn`), then making views use those classes and deleting their duplicated scoped rules. Keep scoped styles for things that are genuinely unique to one view, such as a specific chart.

Don't touch `<script>` logic, computed properties, API calls, emitted events or props while doing this. Template changes should be limited to wrappers, class names and the order of purely presentational elements.

### 5. Verify

1. **Build**: run the production build (`npm run build` or the project's equivalent). It must pass with no new warnings.
2. **Run and look**: start the dev server and visit every route. Check the browser console for errors.
3. **Screenshots**: if Playwright is available, capture every route at 1440px, plus the main route at 900px and 390px to prove the collapsed rail and the mobile drawer work. Open the drawer in the 390px shot.
4. **Behavior check**: click every nav item, use each global filter once, open each modal you can reach from the shell. Everything that worked before must still work.
5. **Project tests**: run any existing frontend tests. Backend tests aren't affected by this skill, so skip them unless the project's rules say otherwise.

Fix what you find before reporting.

### 6. Report

Finish with a short report to the user:

- What changed in the layout (where navigation, utilities and filters now live).
- Files added and files changed, one line each.
- The tokens file and where to adjust brand colors.
- Screenshot paths (before and after), if taken.
- Anything you noticed but deliberately didn't fix, such as bugs or missing endpoints, so the user can decide.
- Anything you couldn't verify, and why.
