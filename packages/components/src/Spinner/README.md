# Spinner Component

Accessible loading indicator (`role="status"` with a visually hidden label). Used by Card and Modal.

```tsx
import { Spinner } from '@ajaysoni7832/lean-ids-components';

<Spinner />
<Spinner size="large" label="Loading claims" />
```

| Prop | Type | Default |
|------|------|---------|
| `size` | `'small' \| 'medium' \| 'large'` | `'medium'` |
| `label` | `string` | `'Loading'` |
| `color` | `string` | theme primary-600 |
| `as`, `className`, `style`, `ref` | – | – |
