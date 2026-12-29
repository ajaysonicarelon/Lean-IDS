# EmptyState Component

"Nothing to show" block with optional icon, title, description and action. Used by Card and Modal.

```tsx
import { EmptyState, Button } from '@ajaysoni7832/lean-ids-components';

<EmptyState
  title="No documents yet"
  description="Uploaded documents will appear here."
  action={<Button size="small">Upload</Button>}
/>
```

| Prop | Type | Default |
|------|------|---------|
| `icon` | `ReactNode` | – |
| `title` | `ReactNode` | – |
| `description` | `ReactNode` | – |
| `action` | `ReactNode` | – |
| `size` | `'small' \| 'medium' \| 'large'` | `'medium'` |
| `as`, `className`, `style`, `ref` | – | – |
