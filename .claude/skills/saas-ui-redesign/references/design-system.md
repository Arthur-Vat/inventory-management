# Design system reference

The defaults this skill uses for a modern SaaS look. They match `assets/tokens.css`. Adapt colors to the app's brand; keep the structure (scales, roles, component specs) so the result stays consistent.

## Contents

1. Principles
2. Spacing
3. Typography
4. Color roles
5. Radii, borders and shadows
6. Layout dimensions
7. Component specs: sidebar, top bar, page header, card, KPI tile, table, button, input/select, badge, modal
8. Common mistakes

---

## 1. Principles

- **Quiet surfaces, clear hierarchy.** Most of the screen is white or near-white. Hierarchy comes from type size and weight and from spacing, not from colored backgrounds or heavy borders.
- **One accent color.** The primary color marks the active nav item, primary buttons, links and focus rings. Everything else is neutral. Semantic colors (success, warning, danger, info) are only for status.
- **A spacing scale, not pixel values.** Every gap, padding and margin comes from the 4px-based scale. That is what makes pages feel designed rather than assembled.
- **Density suited to data.** B2B dashboards show a lot of data. Use 14px body text and compact controls (36px), but keep generous space between sections (24 to 32px).

## 2. Spacing

4px base. Use the token, not the number.

| Token | Value | Typical use |
|---|---|---|
| `--space-1` | 4px | Icon-to-text in badges, tight inline gaps |
| `--space-2` | 8px | Gap between icon and label, between buttons in a group |
| `--space-3` | 12px | Input horizontal padding, nav item padding |
| `--space-4` | 16px | Gap inside cards between stacked elements, table cell padding |
| `--space-5` | 20px | Sidebar horizontal padding |
| `--space-6` | 24px | Card padding, grid gaps, gap between page sections |
| `--space-8` | 32px | Page padding on desktop, space under the page header |
| `--space-10` | 40px | Large section separation |
| `--space-12` | 48px | Empty states |

Page padding: `--space-8` at 1024px and up, `--space-6` from 768px, `--space-4` below.

## 3. Typography

Font stack: `Inter, ui-sans-serif, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`. If the app already loads a font, keep it. Don't add a web font request just for this.

| Token | Size / line height | Weight | Use |
|---|---|---|---|
| `--text-xs` | 12 / 16 | 500 | Table headers (uppercase, +0.04em tracking), badges, captions |
| `--text-sm` | 13 / 20 | 400-500 | Secondary text, nav items, form labels |
| `--text-base` | 14 / 20 | 400 | Body, table cells, inputs |
| `--text-lg` | 16 / 24 | 600 | Card titles |
| `--text-xl` | 20 / 28 | 600 | Top bar page title |
| `--text-2xl` | 24 / 32 | 600 | Page header title (if not using top bar title) |
| `--text-3xl` | 30 / 36 | 600 | KPI values |

Numbers in tables and KPIs: `font-variant-numeric: tabular-nums` so columns align.
Headings: `letter-spacing: -0.01em` from `--text-xl` up.

## 4. Color roles

Name colors by role, not by hue, so the brand can change without touching components.

| Token | Default (slate + blue) | Role |
|---|---|---|
| `--color-bg` | #f8fafc | App background behind cards |
| `--color-surface` | #ffffff | Cards, sidebar, top bar, modals |
| `--color-surface-muted` | #f1f5f9 | Table header, hover rows, input backgrounds when disabled |
| `--color-border` | #e2e8f0 | Card borders, dividers |
| `--color-border-strong` | #cbd5e1 | Input borders |
| `--color-text` | #0f172a | Primary text, headings |
| `--color-text-muted` | #64748b | Secondary text, table headers, inactive nav |
| `--color-text-subtle` | #94a3b8 | Placeholders, disabled |
| `--color-primary` | #2563eb | Accent: active nav, primary buttons, links, focus |
| `--color-primary-hover` | #1d4ed8 | Hover for primary |
| `--color-primary-soft` | #eff6ff | Active nav background, selected rows |
| `--color-success` / `-soft` | #15803d / #f0fdf4 | Delivered, in stock |
| `--color-warning` / `-soft` | #b45309 / #fffbeb | Low stock, processing |
| `--color-danger` / `-soft` | #b91c1c / #fef2f2 | Backordered, errors |
| `--color-info` / `-soft` | #0369a1 / #f0f9ff | Shipped, informational |

Sidebar: light by default (`--color-surface` with a right border). A dark sidebar (`#0f172a` with `#94a3b8` text, white active text) is a valid variant if the brand calls for it; keep the content area light either way.

Contrast: body text at least 4.5:1, large text and icons at least 3:1. The defaults above pass.

## 5. Radii, borders and shadows

| Token | Value | Use |
|---|---|---|
| `--radius-sm` | 6px | Badges, small buttons |
| `--radius-md` | 8px | Buttons, inputs, nav items |
| `--radius-lg` | 12px | Cards, modals |
| `--shadow-sm` | 0 1px 2px rgb(15 23 42 / 0.05) | Cards |
| `--shadow-md` | 0 4px 12px rgb(15 23 42 / 0.08) | Dropdowns, popovers |
| `--shadow-lg` | 0 16px 40px rgb(15 23 42 / 0.16) | Modals, mobile drawer |

Borders are 1px `--color-border`. Cards get a border *and* a small shadow; never stack heavy shadows.

## 6. Layout dimensions

| Token | Value |
|---|---|
| `--sidebar-width` | 240px |
| `--sidebar-width-collapsed` | 72px |
| `--topbar-height` | 64px |
| `--content-max-width` | 1440px |

Breakpoints: 1024px (full sidebar), 768px (icon rail), below 768px (drawer).

## 7. Component specs

### Sidebar
- Background `--color-surface`, right border `--color-border`, full viewport height, sticky.
- Header: logo or product name, 64px tall to align with the top bar, `--space-5` horizontal padding.
- Nav items: 36px tall, `--radius-md`, `--space-3` horizontal padding, 20px icon + `--space-3` gap + `--text-sm` weight 500 label. Inactive `--color-text-muted`; hover `--color-surface-muted` background and `--color-text`; active `--color-primary-soft` background and `--color-primary` text and icon.
- Optional group labels: `--text-xs`, uppercase, `--color-text-subtle`, `--space-6` above.
- Footer (optional): user or settings, pinned to the bottom with a top border.

### Top bar
- 64px, `--color-surface`, bottom border, sticky at the top of the content column.
- Left: menu button (mobile only) then page title `--text-xl`. Right: utilities with `--space-3` gaps.

### Page header
- Title, optional muted description beneath it, actions right-aligned on the same row. `--space-8` below. If the top bar already shows the title, the page header can hold just the description and actions, or be omitted.

### Card
- `--color-surface`, 1px `--color-border`, `--radius-lg`, `--shadow-sm`, padding `--space-6`.
- Card header: title `--text-lg`, optional actions right; `--space-4` below.

### KPI tile
- A card. Label `--text-sm` muted on top, value `--text-3xl` tabular-nums, optional delta badge or caption below with `--space-2` gaps.
- KPI row: `grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: var(--space-6)`.

### Table
- Lives inside a card with zero padding, or padding and a negative-margin table; header row `--color-surface-muted`.
- Header cells: `--text-xs`, uppercase, 0.04em tracking, `--color-text-muted`, weight 500.
- Body cells: `--text-base`, padding `--space-3` vertical and `--space-4` horizontal, 1px bottom border, last row none.
- Numbers right-aligned with tabular figures. Row hover `--color-surface-muted`. Clickable rows get `cursor: pointer`.
- Wrap in `overflow-x: auto` for small screens.

### Button
- 36px tall, `--radius-md`, `--space-4` horizontal padding, `--text-sm` weight 500.
- Primary: `--color-primary` bg, white text. Secondary: surface bg, `--color-border-strong` border, `--color-text`. Ghost: transparent, muted text, surface-muted on hover.
- Focus: `outline: 2px solid var(--color-primary); outline-offset: 2px` via `:focus-visible`.

### Input and select
- 36px tall, `--radius-md`, 1px `--color-border-strong`, `--space-3` padding, `--text-base`.
- Focus: border `--color-primary` plus a 3px `--color-primary-soft` ring.
- Labels above, `--text-sm` weight 500, `--space-1` gap.

### Badge
- `--text-xs` weight 500, `--radius-sm`, `--space-1` vertical and `--space-2` horizontal padding, semantic `-soft` background with the matching strong text color.

### Modal
- `--radius-lg`, `--shadow-lg`, `--space-6` padding, max-width 560px (or 800px for detail views), backdrop `rgb(15 23 42 / 0.4)`.

## 8. Common mistakes

- Leaving the old top nav in place next to the sidebar.
- Restyling App.vue only: the shell looks new but every page still has its own spacing, which reads as unfinished.
- Using the accent color for decoration (card headers, borders), which dilutes the active state.
- Making `/` match every route so "Dashboard" is always highlighted.
- Hard-coding nav labels when the app has i18n.
- Fixed-width content that overflows next to the sidebar at 1024 to 1280px. Use `min-width: 0` on the content column so tables and charts can shrink.
- Changing script logic while editing templates.
