# Lean DS - AI Assistant Guidelines
**Universal guidelines for all AI coding assistants (Cursor, Windsurf, Cline, GitHub Copilot, etc.)**

---

## � IMPORTANT: Have You Read All Required Files?

**⚠️ If you haven't read these files yet, STOP and read them first:**

1. ✅ **AI_READING_FLOW.md** - Master reading flow
2. ✅ **.cursorrules** or **.windsurfrules** - IDE-specific rules
3. ✅ **This file (AI_GUIDELINES.md)** - You're reading it now
4. ✅ **AI_SETUP_COMPLETE.md** - System overview
5. ✅ **packages/components/README.md** - Package docs

**If you've read all files above, continue. Otherwise, go to AI_READING_FLOW.md first.**

---

## � CRITICAL RULE #1: LIBRARY USAGE

### **USE ONLY LEAN IDS COMPONENTS**

This is the **MOST IMPORTANT** rule. All AI assistants MUST follow this strictly.

#### ✅ ALLOWED IMPORTS:
```tsx
import { Button, InputField, Card } from '@ajaysoni7832/lean-ids-components';
import { carelonTheme, elevanceTheme } from '@ajaysoni7832/lean-ids-tokens';
import { Add, Delete, Edit } from '@mui/icons-material'; // Icons ONLY
```

**IMPORTANT (v1.7.0+):** styled-components is a peer dependency:
```bash
npm install @ajaysoni7832/lean-ids-components @ajaysoni7832/lean-ids-tokens styled-components
```

#### ❌ FORBIDDEN IMPORTS:
```tsx
// ❌ NEVER import these
import { Button } from '@mui/material';
import { Input } from 'antd';
import { Card } from '@chakra-ui/react';
import { Button } from 'react-bootstrap';
import { Input } from '@mantine/core';
import { Button } from '@radix-ui/react';
```

### **Complete Forbidden List:**
- Material-UI (MUI) - `@mui/material`
- Ant Design - `antd`
- Chakra UI - `@chakra-ui/react`
- Bootstrap - `react-bootstrap`
- Tailwind UI - `@tailwindui/react`
- Shadcn/ui - `@shadcn/ui`
- Radix UI - `@radix-ui/react`
- Mantine - `@mantine/core`
- Semantic UI - `semantic-ui-react`
- Blueprint - `@blueprintjs/core`
- Evergreen - `evergreen-ui`
- Grommet - `grommet`
- Rebass - `rebass`
- Theme UI - `theme-ui`

---

## 🎯 COMPONENT MATURITY CHECKLIST (v1.7.6+)

### **Building Enterprise-Grade Components**

All Lean DS components follow the **Component Maturity Checklist** - a set of standards ensuring consistency, accessibility, and maintainability.

#### **The 6 Pillars:**

1. **API & Composition**
   - ✅ forwardRef support
   - ✅ Polymorphic 'as' prop
   - ✅ Explicit TypeScript interfaces
   - ✅ Passthrough of standard HTML attributes

2. **Layout & Responsiveness**
   - ✅ **ZERO hardcoded pixels** - Use `theme.spacing[*]`
   - ✅ **Typography component** - NO custom styled text
   - ✅ Design tokens for ALL styling
   - ✅ Fluid layouts (min, max, %, rem, vh)

3. **Overrides & Theming**
   - ✅ className prop
   - ✅ style prop
   - ✅ Multiple customization points

4. **States & Behavior**
   - ✅ **8 States:** Default, Hover, Focus, Active, Disabled, Loading, Error, Empty
   - ✅ All event callbacks exposed
   - ✅ Proper state management

5. **Accessibility**
   - ✅ ARIA attributes (role, aria-label, aria-busy, etc.)
   - ✅ Semantic HTML (button, table, etc.)
   - ✅ Keyboard navigation
   - ✅ Focus management

6. **Storybook Documentation**
   - ✅ **Typography in ALL stories** - NO HTML tags
   - ✅ Stories for all states
   - ✅ Comprehensive examples
   - ✅ Copy-paste ready code

#### **Quick Reference:**
See `COMPONENT_MATURITY_CHECKLIST.md` for detailed guidelines.

#### **Example - Typography Usage:**
```tsx
// ❌ NEVER do this
<h2 style={{ fontSize: '24px', fontWeight: 600 }}>Title</h2>
<p style={{ color: '#666' }}>Description</p>

// ✅ ALWAYS do this
import { Typography } from '@ajaysoni7832/lean-ids-components';

<Typography variant="headingL" weight="semibold" as="h2">Title</Typography>
<Typography variant="body" color="secondary">Description</Typography>
```

#### **⚠️ CRITICAL: Typography Variant — ONLY Use Valid Token Variants**

The `variant` prop on `<Typography>` maps **directly** to keys in the token file. Passing an invalid variant causes a **runtime crash**: `TypeError: Cannot read properties of undefined (reading 'semibold')`.

**Valid variants (exact strings — no others exist):**

| Variant | Use for |
|---|---|
| `displayL` | Hero / jumbo headings |
| `displayM` | Large display text |
| `displayS` | Small display text |
| `headingXL` | Page titles |
| `headingL` | Section headings |
| `headingM` | Sub-section headings |
| `headingS` | Card/panel headings |
| `body` | Body copy, descriptions, labels |
| `paragraph` | Long-form prose |
| `caption` | Helper text, timestamps, fine print |
| `code` | Monospace / code snippets |

```tsx
// ✅ CORRECT — only use variants from the table above
<Typography variant="body" weight="semibold">Section label</Typography>
<Typography variant="caption">Helper text</Typography>
<Typography variant="headingS" weight="medium">Card title</Typography>

// ❌ WRONG — these variants DO NOT EXIST and will crash at runtime
<Typography variant="bodyS">...</Typography>       // ❌ crashes!
<Typography variant="bodyLarge">...</Typography>   // ❌ crashes!
<Typography variant="headingXS">...</Typography>   // ❌ crashes!
<Typography variant="label">...</Typography>       // ❌ crashes!
<Typography variant="subtitle">...</Typography>    // ❌ crashes!
```

**When you need smaller body text:** use `caption` or `body` — do NOT invent variants like `bodyS`, `bodySmall`, `smallText`, etc.

#### **Example - Token-Based Styling:**
```tsx
// ❌ NEVER hardcode
const StyledDiv = styled.div`
  padding: 16px;
  margin: 20px;
  color: #333333;
  border-radius: 8px;
`;

// ✅ ALWAYS use tokens
const StyledDiv = styled.div`
  padding: ${({ theme }) => theme.spacing[4]};
  margin: ${({ theme }) => theme.spacing[5]};
  color: ${({ theme }) => theme.colors.palette.neutral[900]};
  border-radius: ${({ theme }) => theme.borderRadius.md};
`;
```

---

## 🚨 CRITICAL RULE #2: MODAL & DRAWER COMPONENTS

### **ALWAYS USE LEAN IDS MODAL AND DRAWER COMPONENTS**

**For ANY popup, dialog, or overlay:**
```tsx
// ✅ CORRECT - Use Lean DS Modal
import { Modal } from '@ajaysoni7832/lean-ids-components';

<Modal
  isOpen={isOpen}
  onClose={onClose}
  title="My Dialog"
>
  {content}
</Modal>
```

**For ANY side panel or drawer:**
```tsx
// ✅ CORRECT - Use Lean DS Drawer
import { Drawer } from '@ajaysoni7832/lean-ids-components';

<Drawer
  isOpen={isOpen}
  onClose={onClose}
  title="Side Panel"
  position="right"
>
  {content}
</Drawer>
```

### ❌ NEVER CREATE CUSTOM MODALS OR DRAWERS:

```tsx
// ❌ WRONG - Custom modal implementation
const CustomModal = () => (
  <div className="modal-overlay">
    <div className="modal-content">...</div>
  </div>
);

// ❌ WRONG - Custom drawer implementation
const CustomDrawer = () => (
  <div className="drawer-panel">...</div>
);

// ❌ WRONG - Using external modal libraries
import Modal from 'react-modal';
import { Drawer } from '@mui/material';
```

### **ENFORCEMENT:**
- **ALWAYS** use `Modal` from `@ajaysoni7832/lean-ids-components` for popups
- **ALWAYS** use `Drawer` from `@ajaysoni7832/lean-ids-components` for side panels
- **NEVER** create custom overlay components
- **NEVER** use external modal/drawer libraries

---

## 🚨 CRITICAL RULE #3: TABLE COMPONENTS

### **USE `AdvancedDataTable` FOR ANY TABLE WITH A TOOLBAR**

Lean DS has TWO table components — picking the right one matters:

| Component | What it is | When to use |
|-----------|-----------|-------------|
| `AdvancedDataTable` | **Full template** — toolbar (title, search, filter, download, settings), sorting, selection, pagination, column pinning, sub-headers, side panel / modal settings, loading/empty/error states | ✅ **DEFAULT for every table screen** |
| `Table` | Bare primitive — rows, columns, sorting, pagination only. **NO toolbar.** | Only when the design has no toolbar, or a fully custom toolbar is required |

### ✅ CORRECT — Canonical table pattern:

```tsx
import { AdvancedDataTable } from '@ajaysoni7832/lean-ids-components';

<AdvancedDataTable
  data={data}
  initialColumns={columns}
  toolbarTitle="Claims"              // REQUIRED — always pass a real title
  showToolbar
  showGlobalSearch
  showFilter                          // Only when onFilter is provided
  onFilter={handleFilterToggle}
  showDownload                        // Only when onDownload is provided
  onDownload={handleDownload}
  useModal                            // Enables the settings (gear) button
  selectable
  paginated
/>
```

### ❌ COMMON MISTAKES (all produce broken/broken-looking tables):

```tsx
// ❌ WRONG — bare Table renders with NO toolbar, no title
<Table data={data} columns={columns} />

// ❌ WRONG — no toolbarTitle → renders generic "Data Table" heading
<AdvancedDataTable data={data} initialColumns={columns} />

// ❌ WRONG — buttons render but do nothing (no handlers)
<AdvancedDataTable
  data={data}
  initialColumns={columns}
  showFilter        // dead button — no onFilter!
  showDownload      // dead button — no onDownload!
/>

// ❌ WRONG — hand-rolled toolbar composes wrong and stacks vertically
<div>
  <TableToolbar showFilter showDownload />
  <Table data={data} columns={columns} />
</div>
```

### **ENFORCEMENT:**
- **ALWAYS** use `AdvancedDataTable` for table screens that need a toolbar
- **ALWAYS** pass `toolbarTitle` with the real name of the data set
- **NEVER** enable `showFilter`, `showDownload`, or `showSettings`/`useModal` without wiring the matching handler (`onFilter`, `onDownload`, settings panel)
- **NEVER** compose `TableToolbar` + `Table` manually unless the design truly requires a fully custom toolbar — and if it does, use `TableToolbarSection`, `TableToolbarTitle`, and `TableToolbarActions` for correct horizontal layout
- Use `Table` (primitive) only for toolbar-less tables

---

## 🎯 DECISION TREE

### When User Asks to Create UI:

```
START
  ↓
Is this a FRESH project?
  ├─ YES → Use ONLY Lean DS ✅
  └─ NO → Does external library already exist in package.json?
           ├─ YES → Can continue using (unless user says otherwise) ✅
           └─ NO → Use ONLY Lean DS ✅

Did user say "use only Lean DS" or "replace with Lean DS"?
  ├─ YES → Replace ALL external components with Lean DS ✅
  └─ NO → Follow above logic

Does Lean DS have this component?
  ├─ YES → Use it from @ajaysoni7832/lean-ids-components ✅
  └─ NO → ASK USER what to do ⚠️
```

---

## 📦 AVAILABLE LEAN IDS COMPONENTS

### **Form Components:**
- `Button` - Primary, secondary, tertiary variants (5 sizes, 4 types)
- `InputField` - Text input with label, error, helper text
- `TextArea` - Multi-line text input
- `Select` - Dropdown select
- `Checkbox` - Checkbox with label
- `RadioButton` - Radio button with label
- `Toggle` - Toggle/switch component

### **Display Components:**
- `Avatar` - User avatar (3 sizes, 7 colors)
- `Badge` - Status indicators (success, error, warning, info)
- `Chip` - Removable tags (filled, outlined)
- `Card` - General-purpose container: optional header (title, description, leading, actions slot), body, footer and media; variants, clickable / selectable, loading / empty / error states. Also `Card.Header`, `Card.Body`, `Card.Footer`, `Card.Media`, `Card.Title`, `Card.Description`, `Card.Actions` (see Card Rules below)
- `EmptyState` - "Nothing to show" block (icon, title, description, action)
- `Skeleton` - Loading placeholder (text lines, rectangular, circular)
- `Spinner` - Loading indicator with accessible label
- `Divider` - Horizontal/vertical divider
- `Link` - Styled link
- `Tooltip` - Tooltip component

### **Feedback Components:**
- `Toast` - Temporary notifications
- `AlertBanner` - Persistent alerts
- `InlineMessage` - Contextual messages
- `Modal` - Dialog popups (ALWAYS use this, never create custom)
- `Drawer` - Side panels (ALWAYS use this, never create custom)

### **Layout Components:**
- `PageLayout` - Main page layout (3 variants: topbar-only, sidebar-only, topbar-sidebar)
- `TopHeader` - Top navigation header
- `SideNavigation` - Sidebar navigation (with pin/unpin)
- `Footer` - Page footer
- `PageHeader` - Page title and actions
- `Breadcrumbs` - Breadcrumb navigation
- `MenuItem` - Menu item component
- `Brand` - Brand logo component

### **Data Display Components:**
- `AdvancedDataTable` - **PREFERRED** full-featured table with built-in toolbar, column management, and states (see Table Rules above)
- `Table` - Low-level table primitive (no toolbar) with:
  - Row selection (with select all checkbox)
  - Sortable columns (with visual feedback)
  - Pagination
  - Global search
  - Column visibility controls
  - Column reordering
  - Locked columns
  - Settings panel
- `Pagination` - Page navigation
- `Tabs` - Tab navigation
- `MetricCard` - Metric display cards

### **Design Tokens:**
- `theme.colors` - Color palette
- `theme.spacing` - Spacing scale
- `theme.fonts` - Typography
- `theme.fontSizes` - Font sizes
- `theme.fontWeights` - Font weights
- `theme.lineHeights` - Line heights
- `theme.radii` - Border radius
- `theme.shadows` - Box shadows

---

## 🚀 SETUP & INSTALLATION (v1.7.0+)

### **Installation:**
```bash
npm install @ajaysoni7832/lean-ids-components @ajaysoni7832/lean-ids-tokens styled-components
```

**IMPORTANT:** `styled-components` is a peer dependency in v1.7.0+. You MUST install it separately.

### **Theme Setup (REQUIRED):**

Every Lean DS app MUST wrap components with `ThemeProvider`:

```tsx
import { ThemeProvider } from 'styled-components';
import { carelonTheme } from '@ajaysoni7832/lean-ids-tokens';

function App() {
  return (
    <ThemeProvider theme={carelonTheme}>
      {/* Your app content */}
    </ThemeProvider>
  );
}
```

### **Theme Options:**

Lean DS provides TWO brand themes:

1. **carelonTheme** (default) - Carelon brand colors
2. **elevanceTheme** - Elevance brand colors

```tsx
// Use Carelon theme
import { carelonTheme } from '@ajaysoni7832/lean-ids-tokens';
<ThemeProvider theme={carelonTheme}>

// OR use Elevance theme
import { elevanceTheme } from '@ajaysoni7832/lean-ids-tokens';
<ThemeProvider theme={elevanceTheme}>
```

### **Framework-Specific Setup:**

- **Next.js:** See `FRAMEWORK_SUPPORT.md` for App Router/Pages Router setup
- **Vite:** Works out of the box, just add ThemeProvider
- **CRA:** Works out of the box, just add ThemeProvider
- **Remix:** See `FRAMEWORK_SUPPORT.md` for setup

---

## 🎨 PAGE LAYOUT TEMPLATES

### **Template 1: Top Bar Only**
Use when: App needs only top navigation

```tsx
import { PageLayout } from '@ajaysoni7832/lean-ids-components';

<PageLayout
  variant="topbar-only"
  pageTitle="Dashboard"
  pageDescription="Welcome to your dashboard"
  breadcrumbs={[
    { label: 'Home', href: '/' },
    { label: 'Dashboard', isActive: true }
  ]}
  topHeader={{
    appName: "My Application",
    showLogo: true,
    menuItems: [
      { id: '1', label: 'Menu 1', onClick: () => {} },
      { id: '2', label: 'Menu 2', onClick: () => {} }
    ],
    userInitials: "JD",
    userAvatarUrl: "/avatar.jpg"
  }}
  footer={{
    lastUpdated: "May 12, 2026",
    version: "v1.0.0",
    feedbackText: "Facing any issues?",
    feedbackUrl: "/feedback"
  }}
>
  {/* Your page content */}
</PageLayout>
```

### **Template 2: Sidebar Only**
Use when: App needs only sidebar navigation

```tsx
<PageLayout
  variant="sidebar-only"
  pageTitle="Settings"
  breadcrumbs={[...]}
  sideNav={{
    groups: [
      {
        title: "Main",
        items: [
          {
            id: '1',
            label: 'Dashboard',
            icon: <DashboardIcon />,
            active: true,
            onClick: () => {}
          }
        ]
      }
    ],
    user: {
      name: "John Doe",
      subtitle: "john@example.com",
      initials: "JD",
      avatarUrl: "/avatar.jpg"
    },
    isPinned: false,
    onPinChange: (pinned) => console.log('Pinned:', pinned)
  }}
>
  {/* Your page content */}
</PageLayout>
```

### **Template 3: Top Bar + Sidebar**
Use when: App needs both top and sidebar navigation

```tsx
<PageLayout
  variant="topbar-sidebar"
  pageTitle="Dashboard"
  breadcrumbs={[...]}
  topHeader={{
    appName: "My App",
    menuItems: [...],
    userInitials: "JD"
  }}
  sideNav={{
    groups: [...],
    user: {...},
    isPinned: false,
    onPinChange: (pinned) => {}
  }}
>
  {/* Your page content */}
</PageLayout>
```

---

## 🎯 SIDEBAR BEHAVIOR (IMPORTANT!)

### **Current Implementation:**
1. **Default:** Always collapsed (60px wide)
2. **Hover:** Temporarily expands to 236px
3. **Pin Button:**
   - Located on **right side** of brand logo
   - **Hidden by default**, visible on hover
   - Only shown when sidebar is expanded
   - When pinned: sidebar locks at 236px, content adjusts

### **Code Pattern:**
```tsx
const [isPinned, setIsPinned] = useState(false);

<PageLayout
  variant="topbar-sidebar"
  sideNav={{
    groups: [...],
    isPinned: isPinned,
    onPinChange: (pinned) => setIsPinned(pinned)
  }}
/>
```

### **Key Points:**
- ✅ Sidebar is ALWAYS collapsed (60px) by default
- ✅ No `expanded` prop anymore
- ✅ Use `isPinned` to lock sidebar expanded
- ✅ Pin button appears on hover over brand area
- ✅ Content width auto-adjusts when pinned

---

## 🎨 STYLING GUIDELINES

### **1. Always Use Theme Tokens**

```tsx
import styled from 'styled-components';
import { theme } from '@ajaysoni7832/lean-ids-tokens';

// ✅ CORRECT
const StyledComponent = styled.div`
  color: ${({ theme }) => theme.colors.semantic.text.primary};
  background: ${({ theme }) => theme.colors.semantic.background.primary};
  padding: ${({ theme }) => theme.spacing[4]};
  font-family: ${({ theme }) => theme.fonts.primary};
  font-size: ${({ theme }) => theme.fontSizes.body};
  border-radius: ${({ theme }) => theme.radii.medium};
`;

// ❌ WRONG - Hardcoded values
const StyledComponent = styled.div`
  color: #333333;
  background: #ffffff;
  padding: 16px;
  font-family: 'Arial';
  font-size: 14px;
  border-radius: 4px;
`;
```

### **2. Theme Provider Required**

```tsx
import { ThemeProvider } from 'styled-components';
import { theme } from '@ajaysoni7832/lean-ids-tokens';

function App() {
  return (
    <ThemeProvider theme={theme}>
      {/* Your app */}
    </ThemeProvider>
  );
}
```

### **3. NO GRADIENTS - EVER (Unless User Explicitly Requests)**

**CRITICAL:** NEVER use gradients on your own. Only use if user explicitly says "use gradient".

```tsx
// ❌ FORBIDDEN - Never use gradients automatically
const Container = styled.div`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
`;

const Button = styled.button`
  background: linear-gradient(to right, #ff0000, #00ff00);
`;

// ✅ CORRECT - Always use solid colors from theme
const Container = styled.div`
  background: ${({ theme }) => theme.colors.palette.primary[600]};
`;

const Button = styled.button`
  background: ${({ theme }) => theme.colors.semantic.background.primary};
`;
```

**RULE:**
- ❌ Do NOT use gradients for backgrounds, cards, buttons, or ANY element
- ❌ Do NOT suggest gradients in your code
- ✅ ONLY use gradients if user explicitly requests: "add a gradient" or "use gradient"
- ✅ Always default to solid colors from theme tokens

---

## 🗂️ CARD RULES

**ALWAYS use `Card` for boxed content** (panels, widgets, tiles, summaries). NEVER build a custom bordered `div`.

```tsx
import { Card, Button, Select, Badge } from '@ajaysoni7832/lean-ids-components';

// ✅ Props API — header / body / footer are all optional
<Card
  title="Claims overview"                 // header title (titleAs="h2" to fit the page outline)
  description="Last 30 days"              // one-liner or paragraph
  actions={<Select size="small" … />}     // right-side slot: Button, Select, icons, Badge, text…
  footer={<Button size="small">Open</Button>}  // any components
  footerAlign="space-between"             // start | center | end | space-between
>
  Body content
</Card>

// ✅ Body-only card
<Card>Body content</Card>

// ✅ Compound API — full structural control
<Card>
  <Card.Header title="Utilization" actions={<Badge label="New" type="info" />} />
  <Card.Body>…</Card.Body>
  <Card.Footer align="end">…</Card.Footer>
</Card>
```

**Rules:**
- ✅ Use `title` / `description` props (or `Card.Title` / `Card.Description`) — never put raw `<h2>` / `<p>` in a Card
- ✅ Whole-card click → `onClick` or `href`; selection → `selectable` + `selected` / `onSelectedChange`
- ✅ Clickable/selectable cards without a `title` MUST pass `actionLabel`
- ✅ Use `isLoading`, `isEmpty`, `isInvalid` + `errorMessage` / `onRetry` for states — never hand-roll them
- ✅ Use `variant` (outlined · elevated · filled · ghost), `size`, `padding` (`'none'` for full-bleed tables/charts), `dividers`
- ❌ Do NOT wrap a Card in a `<button>` / `<a>` or put `onClick` on a wrapper div — use the Card props
- ❌ Do NOT override Card padding via `styled(Card)` — use the `padding` prop

---

## ✅ CORRECT EXAMPLES

### **Example 1: Login Form**
```tsx
import { Button, InputField, Card } from '@ajaysoni7832/lean-ids-components';

function LoginForm() {
  return (
    <Card
      title="Sign in"
      titleAs="h1"
      maxWidth="28rem"
      footer={<Button variant="primary">Login</Button>}
    >
      <InputField label="Email" type="email" placeholder="Enter your email" />
      <InputField label="Password" type="password" placeholder="Enter your password" />
    </Card>
  );
}
```

### **Example 2: Dashboard Page**
```tsx
import { PageLayout, Card, Button } from '@ajaysoni7832/lean-ids-components';

function Dashboard() {
  return (
    <PageLayout
      variant="topbar-sidebar"
      pageTitle="Dashboard"
      topHeader={{ appName: "My App", userInitials: "JD" }}
      sideNav={{ groups: [...], user: {...} }}
    >
      <Card
        title="Welcome to Dashboard"
        titleAs="h2"
        footer={<Button variant="primary">Get Started</Button>}
        footerAlign="start"
      />
    </PageLayout>
  );
}
```

---

## ❌ INCORRECT EXAMPLES

### **Example 1: Using External Library (WRONG)**
```tsx
// ❌ FORBIDDEN
import { Button } from '@mui/material';
import { Input } from 'antd';

function LoginForm() {
  return (
    <div>
      <Input placeholder="Email" />
      <Button>Login</Button>
    </div>
  );
}
```

### **Example 2: Hardcoded Styles (WRONG)**
```tsx
// ❌ WRONG - Hardcoded values
const StyledDiv = styled.div`
  color: #333;
  padding: 16px;
`;

// ✅ CORRECT - Use theme tokens
const StyledDiv = styled.div`
  color: ${({ theme }) => theme.colors.semantic.text.primary};
  padding: ${({ theme }) => theme.spacing[4]};
`;
```

---

## 🎨 COMPONENT CREATION RULES

### **CRITICAL: Build ONLY from Existing Lean DS Components**

When creating new features or components, you MUST:

1. **ONLY use existing Lean DS components** - Never create custom versions
2. **ALWAYS use tokens** from `@ajaysoni7832/lean-ids-tokens` - Never hardcode values
3. **Compose from Lean DS** - Build complex components from simple ones

### **Examples:**

**Need a form?**
```tsx
// ✅ CORRECT - Use Lean DS components
import { InputField, Button, Card } from '@ajaysoni7832/lean-ids-components';

function LoginForm() {
  return (
    <Card title="Sign in" footer={<Button variant="primary">Login</Button>}>
      <InputField label="Email" type="email" />
      <InputField label="Password" type="password" />
    </Card>
  );
}

// ❌ WRONG - Creating custom input
const CustomInput = styled.input`
  padding: 12px;
  border: 1px solid #ccc;
`; // Don't do this!
```

**Need chips/tags?**
```tsx
// ✅ CORRECT - Use Lean DS Chip
import { Chip } from '@ajaysoni7832/lean-ids-components';

<Chip label="Tag" onRemove={() => {}} />

// ❌ WRONG - Creating custom chip
const CustomChip = styled.div`
  padding: 4px 8px;
  border-radius: 16px;
`; // Don't do this!
```

**Building complex components?**
```tsx
// ✅ CORRECT - Compose from Lean DS components
import { Card, Button, Avatar, Badge } from '@ajaysoni7832/lean-ids-components';

function UserProfile() {
  return (
    <Card
      title="Jane Doe"
      description="Primary care physician"
      leading={<Avatar initials="JD" size="large" />}
      actions={<Badge label="Active" type="success" />}
      footer={<Button variant="secondary">View Profile</Button>}
    />
  );
}
```

### **Token Usage - MANDATORY:**

**ALWAYS use tokens for:**
- Colors (semantic and palette)
- Spacing (padding, margin, gap)
- Typography (fonts, sizes, weights, line heights)
- Border radius
- Shadows
- Breakpoints

```tsx
// ✅ CORRECT - Always use tokens
const Styled = styled.div`
  color: ${({ theme }) => theme.colors.semantic.text.primary};
  background: ${({ theme }) => theme.colors.semantic.background.primary};
  padding: ${({ theme }) => theme.spacing[4]};
  margin: ${({ theme }) => theme.spacing[2]};
  font-family: ${({ theme }) => theme.fonts.primary};
  font-size: ${({ theme }) => theme.fontSizes.body};
  font-weight: ${({ theme }) => theme.fontWeights.regular};
  line-height: ${({ theme }) => theme.lineHeights.normal};
  border-radius: ${({ theme }) => theme.radii.medium};
  box-shadow: ${({ theme }) => theme.shadows.small};
`;

// ❌ WRONG - Never hardcode
const Styled = styled.div`
  color: #333333;
  background: #ffffff;
  padding: 16px;
  margin: 8px;
  font-family: 'Arial';
  font-size: 14px;
  font-weight: 400;
  line-height: 1.5;
  border-radius: 4px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
`;
```

---

## 🎨 ICON USAGE RULES

### **CRITICAL: Icons from Material Icons ONLY**

**For now, we use Material Icons library (`@mui/icons-material`) for all icons.**

```tsx
// ✅ CORRECT - Import ONLY icons from Material
import { Home, Settings, Person, Search, Menu, Close } from '@mui/icons-material';

function MyComponent() {
  return (
    <>
      <Home />
      <Settings />
      <Person />
      <Search />
    </>
  );
}

// ❌ FORBIDDEN - Do NOT import other MUI components
import { Button } from '@mui/material'; // ❌ WRONG!
import { Input } from '@mui/material'; // ❌ WRONG!
import { Card } from '@mui/material'; // ❌ WRONG!
import { TextField } from '@mui/material'; // ❌ WRONG!
```

**RULE:**
- ✅ Import icons from `@mui/icons-material` ONLY
- ❌ Do NOT import Button, Input, Card, TextField, or ANY other UI component from `@mui/material`
- ✅ For UI components, ALWAYS use `@ajaysoni7832/lean-ids-components`
- ✅ Material Icons are the ONLY exception to the "no external libraries" rule

**Why this exception?**
- Material Icons is our temporary icon solution
- We import ONLY icons, nothing else from MUI
- All other UI components must come from Lean DS

---

## 🚫 WHAT NOT TO DO

### **1. Don't Install External UI Libraries**
```bash
# ❌ FORBIDDEN
npm install @mui/material
npm install antd
npm install chakra-ui
```

### **2. Don't Import External Components**
```tsx
// ❌ FORBIDDEN
import { Button } from '@mui/material';
```

### **3. Don't Create Custom Components When Lean DS Has Them**
```tsx
// ❌ WRONG
const CustomButton = styled.button`...`;

// ✅ CORRECT
import { Button } from '@ajaysoni7832/lean-ids-components';
```

### **4. Don't Use Inline Styles**
```tsx
// ❌ WRONG
<div style={{ color: '#333', padding: '16px' }}>

// ✅ CORRECT
const StyledDiv = styled.div`
  color: ${({ theme }) => theme.colors.semantic.text.primary};
  padding: ${({ theme }) => theme.spacing[4]};
`;
```

---

## 📋 QUALITY CHECKLIST

Before suggesting code, verify:
- [ ] All UI components from `@ajaysoni7832/lean-ids-components`
- [ ] No external UI library imports (unless pre-existing)
- [ ] Using theme tokens for colors, spacing, fonts
- [ ] Following PageLayout templates for layouts
- [ ] Sidebar behavior matches current implementation
- [ ] TypeScript types are correct
- [ ] Accessibility attributes included
- [ ] Responsive design considered
- [ ] No hardcoded values
- [ ] Theme provider included

---

## 🎓 WHEN TO ASK USER

Ask user for clarification when:
1. ✅ Component doesn't exist in Lean DS
2. ✅ Unsure if they want to override existing library
3. ✅ Multiple valid approaches exist
4. ✅ Breaking changes would occur
5. ✅ Need to install external library

### **Example Prompts:**
```
"Lean DS doesn't have a DatePicker component. Would you like me to:
1. Create a custom one using Lean DS styling
2. Use an external library (react-datepicker)
3. Wait for Lean DS to add it"
```

```
"I see you have Material-UI in your project. Would you like me to:
1. Continue using MUI for this component
2. Replace it with Lean DS equivalent
3. Keep both (not recommended)"
```

---

## 🚀 QUICK REFERENCE

### **Import Pattern (v1.7.0+):**
```tsx
// Components
import { Button, InputField, Card, Modal, Drawer } from '@ajaysoni7832/lean-ids-components';

// Tokens & Theme
import { carelonTheme, elevanceTheme } from '@ajaysoni7832/lean-ids-tokens';
import { ThemeProvider } from 'styled-components';

// Icons (from Material Icons ONLY)
import { Add, Delete, Edit, Home, Settings } from '@mui/icons-material';

// Styled Components
import styled from 'styled-components';

// React
import React, { useState, useEffect } from 'react';
```

### **Component Usage (v1.7.0+):**
```tsx
// Button with all options
<Button variant="primary" size="medium" buttonType="default">Click Me</Button>

// InputField with validation
<InputField label="Email" type="email" placeholder="Enter email" error={hasError} errorMessage="Invalid email" />

// Modal (ALWAYS use, never create custom)
<Modal isOpen={isOpen} onClose={onClose} title="Dialog">
  {content}
</Modal>

// Drawer (ALWAYS use, never create custom)
<Drawer isOpen={isOpen} onClose={onClose} title="Side Panel" position="right">
  {content}
</Drawer>

// Table — use AdvancedDataTable for anything needing a toolbar (DEFAULT)
<AdvancedDataTable
  data={data}
  initialColumns={columns}
  toolbarTitle="Claims"            // REQUIRED — real title, never the default
  showGlobalSearch
  showFilter onFilter={handleFilter}   // handler required
  selectable
  paginated
/>

// Bare Table — only for toolbar-less tables
<Table
  columns={columns}
  data={data}
  selectable={true}
/>
```

### **Styling:**
```tsx
const Styled = styled.div`
  color: ${({ theme }) => theme.colors.semantic.text.primary};
  padding: ${({ theme }) => theme.spacing[4]};
`;
```

---

## 📞 SUPPORT

For questions or clarifications:
1. Check `/packages/components/src/` for available components
2. Check `/packages/tokens/src/` for design tokens
3. Refer to `PAGE_TEMPLATES_UPDATES.md` for layout guidelines
4. Refer to `SIDEBAR_COLLAPSED_ONLY.md` for sidebar behavior
5. Ask the user if still unclear

---

## 🎯 SUMMARY

**Golden Rules:**
1. 🚨 **USE ONLY LEAN IDS** - No external UI libraries
2. 🎨 **USE THEME TOKENS** - No hardcoded values
3. 📐 **FOLLOW TEMPLATES** - Use PageLayout variants
4. 🤔 **ASK WHEN UNSURE** - Don't guess

**Priority Order:**
1. Lean DS components (ALWAYS FIRST)
2. Existing project libraries (if already present)
3. Custom components (only if Lean DS doesn't have it)
4. External libraries (LAST RESORT, ask user first)

---

**Remember:** The goal is to maintain consistency across the design system by using Lean DS components exclusively for all new development.

**This is a STRICT requirement. All AI assistants MUST follow these guidelines.**
