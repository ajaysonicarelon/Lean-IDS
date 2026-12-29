# Skeleton Component

Decorative loading placeholder (`aria-hidden`). Pair with `aria-busy` on the loading region. Used by Card.

```tsx
import { Skeleton } from '@ajaysoni7832/lean-ids-components';

<Skeleton lines={3} />
<Skeleton variant="rectangular" height="8rem" />
<Skeleton variant="circular" height="2.5rem" />
```

| Prop | Type | Default |
|------|------|---------|
| `variant` | `'text' \| 'rectangular' \| 'circular'` | `'text'` |
| `lines` | `number` (text only) | `1` |
| `width` / `height` | `string` | `'100%'` / 12px token |
| `animate` | `boolean` | `true` (off for reduced motion) |
| `as`, `className`, `style`, `ref` | – | – |
