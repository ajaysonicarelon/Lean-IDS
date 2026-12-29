# Chip Component

Removable tags and filters.

## Quick Start

```tsx
import { Chip } from '@ajaysoni7832/lean-ids-components';
<Chip label="Tag" onDelete={() => {}} />
```

## API

| Prop | Type | Default |
|------|------|---------|
| `label` | `string` | - |
| `variant` | `'filled' \| 'outlined'` | `'filled'` |
| `onDelete` | `() => void` | - |
| `maxWidth` | `string` | `'100%'` |
| `title` | `string` | - |

`ChipProps` extends `HTMLAttributes<HTMLElement>`, so standard HTML attributes like `title`, `style`, and `className` are passed through to the chip element.

## Label Truncation

Chips never overflow their container: `maxWidth` defaults to `100%` and long labels truncate with an ellipsis. Pass `title` to show the full text on hover.

```tsx
<Chip
  label="A very long tag label that gets truncated"
  title="A very long tag label that gets truncated"
/>
```

## Examples

```tsx
<Chip label="Filled" variant="filled" />
<Chip label="Outlined" variant="outlined" />
<Chip label="Removable" onDelete={() => removeTag()} />
```

## Summary

Use Chip for tags, filters, and removable items.
