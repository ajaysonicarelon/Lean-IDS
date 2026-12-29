# Card Component

General-purpose content container. Put any content anywhere on a page or in a product.

- **Header** (optional) — title, description (one-liner or paragraph), leading icon/avatar, info tooltip, and a free **actions** slot (Button, Select, icons, Badge, text…)
- **Body** (optional) — anything
- **Footer** (optional) — anything (Buttons, Badges, Chips, Select, text…)
- **Media** (optional) — full-bleed image / chart preview, vertical or horizontal

## Quick Start

```tsx
import { Card, Button, Typography } from '@ajaysoni7832/lean-ids-components';

<Card
  title="Claims overview"
  description="Last 30 days"
  actions={<Button variant="secondary" size="small">View all</Button>}
  footer={<Button size="small">Open</Button>}
>
  <Typography variant="body">1,284 claims processed.</Typography>
</Card>

// Body only
<Card>
  <Typography variant="body">Any content</Typography>
</Card>
```

## Two Authoring Styles

**Props API** — quickest, covers most cases (shown above).

**Compound API** — full structural control. Mix freely with props.

```tsx
<Card variant="elevated">
  <Card.Media aspectRatio="16 / 9"><img src={chart} alt="" /></Card.Media>
  <Card.Header title="Utilization" description="By plan" actions={<Select … />} divider />
  <Card.Body maxHeight="12rem">…</Card.Body>
  <Card.Footer align="space-between" divider>
    <Typography variant="caption">6 items</Typography>
    <Button size="small">Export</Button>
  </Card.Footer>
</Card>

// Fully custom header
<Card>
  <Card.Header>
    <Card.Title as="h2">Custom</Card.Title>
    <Card.Description>Built from parts</Card.Description>
  </Card.Header>
  <Card.Body>…</Card.Body>
</Card>
```

Sub-components are also available as named exports: `CardHeader`, `CardTitle`, `CardDescription`, `CardActions`, `CardBody`, `CardFooter`, `CardMedia`.

## API

### Header

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `title` | `ReactNode` | – | Header title |
| `description` | `ReactNode` | – | One-liner or paragraph under the title |
| `titleAs` | `'h1'…'h6' \| 'p' \| 'span' \| 'div'` | `'h3'` | Heading level — match the page outline |
| `titleLines` / `descriptionLines` | `number` | – | Clamp with ellipsis |
| `leading` | `ReactNode` | – | Icon / avatar before the title |
| `actions` | `ReactNode` | – | Free slot: Button, Select, icon buttons, Badge, text… |
| `titleInfo` | `string` | – | Info icon with tooltip next to the title |
| `titleInfoLabel` | `string` | `'More information'` | Accessible label of the info icon |
| `onTitleInfoClick` | `(e) => void` | – | Info icon click |
| `headerAlign` | `'start' \| 'center' \| 'end'` | `'start'` | Title block alignment |
| `actionsPlacement` | `'start' \| 'end' \| 'bottom'` | `'end'` | Actions position |
| `headerVerticalAlign` | `'start' \| 'center' \| 'end'` | `'start'` | Vertical alignment of header items |
| `customHeader` | `ReactNode \| (ctx) => ReactNode` | – | Replace the whole header |

### Body, Footer, Media

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `children` | `ReactNode` | – | Body content, or `Card.*` sub-components |
| `bodyMaxHeight` | `string` | – | Scrollable body (keyboard focusable) |
| `footer` | `ReactNode` | – | Footer content |
| `footerAlign` | `'start' \| 'center' \| 'end' \| 'space-between'` | `'end'` | Footer alignment |
| `customFooter` | `ReactNode \| (ctx) => ReactNode` | – | Replace the whole footer |
| `media` | `ReactNode` | – | Full-bleed media |
| `mediaPosition` | `'start' \| 'end'` | `'start'` | Top/left or bottom/right |
| `mediaWidth` | `string` | `'40%'` | Media width when horizontal |
| `mediaAspectRatio` | `string` | – | e.g. `'16 / 9'` |

### Appearance & Layout

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'outlined' \| 'elevated' \| 'filled' \| 'ghost'` | `'outlined'` | Surface style |
| `size` | `'small' \| 'medium' \| 'large'` | `'medium'` | Text scale and gaps |
| `padding` | `'none' \| 'small' \| 'medium' \| 'large'` | = `size` | `'none'` for full-bleed tables/charts |
| `orientation` | `'vertical' \| 'horizontal'` | `'vertical'` | Horizontal stacks automatically when narrow |
| `dividers` / `headerDivider` / `footerDivider` | `boolean` | `false` | Full-bleed section dividers |
| `nested` | `boolean` | auto | Nested styling (auto-detected inside another Card) |
| `width` / `maxWidth` / `minWidth` / `height` | `string` | fluid | Any CSS length |
| `fullHeight` | `boolean` | `false` | Fill parent height (equal-height grid rows) |
| `as` | `ElementType` | `'div'` | `section`, `article`, `li`… |

### Interactive

| Prop | Type | Description |
|------|------|-------------|
| `onClick` | `(e) => void` | Whole card clickable (native `<button>` overlay) |
| `href` / `target` / `rel` | `string` | Whole card is a link (native `<a>` overlay) |
| `linkComponent` | `ElementType` | Router link (React Router / Next.js) |
| `actionLabel` | `string` | Accessible name — **required when there is no `title`** |
| `selectable` | `boolean` | Toggle card (`aria-pressed`) |
| `selected` / `defaultSelected` | `boolean` | Controlled / uncontrolled selection |
| `onSelectedChange` | `(selected, e) => void` | Selection change |
| `showSelectionIndicator` | `boolean` (`true`) | Check indicator in the top-end corner |

Inner controls (Buttons, Selects, links, inputs…) keep working inside clickable cards and never trigger the card action. For custom clickable elements that are not native controls, add `data-card-interactive`.

### States

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `disabled` | `boolean` | `false` | Dims and blocks interaction |
| `isLoading` | `boolean` | `false` | Loading |
| `loadingVariant` | `'skeleton' \| 'overlay'` | `'skeleton'` | Skeleton body or spinner overlay |
| `skeletonLines` | `number` | `3` | Skeleton line count |
| `loadingLabel` | `string` | `'Loading'` | Screen-reader label |
| `isEmpty` | `boolean` | `false` | Empty state |
| `emptyTitle` / `emptyMessage` / `emptyIcon` / `emptyAction` | `ReactNode` | – | Empty state content |
| `isInvalid` | `boolean` | `false` | Error state (`role="alert"`) |
| `errorMessage` | `ReactNode` | `'Something went wrong'` | Error text |
| `onRetry` / `retryLabel` | `() => void` / `string` | – / `'Retry'` | Retry button |

In the compound API, loading / empty / error replace the content of `Card.Body`.

### Overrides

`className`, `style`, `headerClassName`, `bodyClassName`, `footerClassName`, `mediaClassName`, `contentClassName`, `titleClassName`, `descriptionClassName`, `actionsClassName`. All other HTML attributes are passed to the root; `ref` points to the root element.

## Examples

```tsx
// Header actions: Select
<Card title="Utilization" actions={<Select size="small" options={ranges} value={range} onChange={setRange} />}>
  <BarChart … />
</Card>

// Clickable / link
<Card title="Gold PPO" description="Compare plan details" onClick={openPlan} />
<Card title="Find a doctor" href="/providers" linkComponent={RouterLink} />

// Selectable group (single select)
{plans.map((p) => (
  <Card key={p.id} title={p.name} selectable selected={plan === p.id} onSelectedChange={() => setPlan(p.id)} />
))}

// States
<Card title="Claims" isLoading />
<Card title="Claims" isEmpty emptyMessage="No claims yet" emptyAction={<Button size="small">Submit claim</Button>} />
<Card title="Claims" isInvalid errorMessage="Couldn't load claims" onRetry={refetch} />

// Horizontal with media
<Card orientation="horizontal" media={<img src={photo} alt="" />} title="Telehealth" footer={<Button size="small">Start visit</Button>} />
```

## Accessibility

- Root gets `role="group"` + `aria-labelledby` (title) when it has a title; use `as="section"` / `as="article"` / `as="li"` when more appropriate
- `titleAs` sets the heading level so cards fit any page outline
- Clickable/selectable cards use a native `<button>`/`<a>` overlay — no nested interactive roles; `aria-pressed` reflects selection; title → accessible name, description → `aria-describedby`
- `aria-busy` while loading; screen-reader loading label; `role="alert"` for errors
- Visible `focus-visible` ring; scrollable body is keyboard focusable
- Logical CSS properties (RTL-safe), transparent borders for forced-colors mode, transitions disabled for `prefers-reduced-motion`

## Summary

Use Card for any grouped content — widgets, summaries, tiles, selectable options, navigation tiles. Never build a custom bordered container.
