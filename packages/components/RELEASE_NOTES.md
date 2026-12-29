# Release Notes - Lean DS v1.9.0

**Release Date:** December 29, 2026  
**Package:** `@ajaysoni7832/lean-ids-components`

---

## 🚀 What's New in v1.9.0

### 🎉 New Components

#### Card — General-Purpose Content Container
- **Flexible anatomy** — Header, body and footer are all optional; body-only cards supported
- **Hybrid API** — Use props (`title`, `actions`, `footer`, `media`…) **or** compound sub-components (`Card.Header`, `Card.Title`, `Card.Description`, `Card.Actions`, `Card.Body`, `Card.Footer`, `Card.Media`), plus `customHeader`/`customFooter` render props
- **Header options** — `description` with `descriptionLines` clamp, `leading` slot, `titleInfo` tooltip, free `actions` slot, `headerAlign`, `actionsPlacement` (start/end/bottom), `headerVerticalAlign`, `titleAs` heading level
- **Variants & layout** — `variant` (outlined/elevated/filled/ghost), `size`, `padding` (incl. `none` for full-bleed media), `dividers`, media slot with vertical/horizontal `orientation`, `fullHeight`, `bodyMaxHeight` scroll body
- **Interactive** — clickable (`onClick`/`href`/`linkComponent`) and selectable (`selected`/`defaultSelected`/`onSelectedChange`, `aria-pressed`) via a native button/link overlay; inner controls keep working
- **States** — hover, focus-visible, active, selected, disabled, loading (skeleton or overlay), empty, error with retry
- forwardRef, polymorphic `as`, per-section className overrides, RTL-safe logical properties, reduced-motion support

#### Spinner, Skeleton, EmptyState
- New shared primitives for loading and empty states — used by Card and Modal, exported for your own use

### ✨ Menu Enhancements
- **`MenuItem.childItems`** — Pass nested items and the menu item automatically opens a `NestedMenuOverlay`; unlimited nesting via `NestedMenuItem.children`. New `nestedMenuTrigger` prop (`'hover'` | `'click'`).
- **`TopHeaderMenuItem.children`** — Top header navigation items get the same nested dropdown support.

### 🐛 Bug Fixes
- **Select dropdown portaled to `document.body`** — Opening the dropdown no longer grows the parent container or adds a scrollbar (clicking that scrollbar used to close it). Repositions on resize/scroll, renders above Modal/Drawer, and long option labels/chips truncate with a hover tooltip.
- **Chip containment** — Chips default to `max-width: 100%` with ellipsis so they never overflow their container.

### ✨ Modal Enhancements
- Loading/empty states now use the shared `Spinner` and `EmptyState` primitives; supports header-less and footer-less layouts.

### 📦 Installation

```bash
npm install @ajaysoni7832/lean-ids-components@1.9.0 @ajaysoni7832/lean-ids-tokens@1.9.0
```

---

# Release Notes - Lean DS v1.8.0

**Release Date:** November 6, 2026  
**Package:** `@ajaysoni7832/lean-ids-components`

---

## 🚀 What's New in v1.8.0

### 🎉 New Components

#### Stepper — Step-by-Step Wizard Indicator
- **`<Stepper>` orchestrator** — Takes a `steps` array plus `activeStep` and derives each step's status automatically. Supports `horizontal`/`vertical` orientation, 3 sizes (`small`/`medium`/`large`), and 4 semantic types (`default`/`safe`/`warning`/`alert`).
- **Per-step control** — Each `StepItem` supports `label`, `description`, `status` override, `errorMessage`, `optional`, `disabled`, custom `icon`, and `key`.
- **Composable primitives** — `StepIndicator` and `StepConnector` are exported separately for fully custom layouts.
- **Interactivity** — `clickable` + `onStepClick` enable non-linear navigation; `content` switches bubble content between `icon` and `number`; `showLabel` enables compact icon-only mode.
- **Accessible** — `aria-current` on the active step, labelled navigation landmark, keyboard support on clickable steps.

### ✨ Select Enhancements
- **Viewport-aware dropdown positioning** — The dropdown now measures available space above and below the trigger on open, flips to render above when space below is under 120px, and dynamically caps `max-height` (up to 300px) so the panel never overflows the viewport.

### ✨ Table Enhancements
- **`onFilter` prop** — `Table` now accepts a real `onFilter` handler wired to the toolbar filter button (previously a no-op stub).
- **Toolbar buttons now opt-in** — `showFilter`, `showDownload`, and `showSettings` now default to `false` on `Table` and `TableToolbar`. ⚠️ **Action required:** if you relied on the old defaults, explicitly pass these props (and their handlers) to keep the buttons visible.
- **`ColumnConfig.sortable`** — New flag in `TableSettings` column config to disable sorting per column (default `true`).

### 📚 Documentation
- Expanded AI assistant guidelines (`.cursorrules`, `.windsurfrules`, `AI_GUIDELINES.md`) with AdvancedDataTable usage patterns
- Updated `COMPONENT_MATURITY_CHECKLIST.md` and `mature-component` skill
- Updated Table README with corrected toolbar prop guidance

### 📦 Installation

```bash
npm install @ajaysoni7832/lean-ids-components@1.8.0 @ajaysoni7832/lean-ids-tokens@1.8.0
```

---

# Release Notes - Lean DS v1.7.12

**Release Date:** September 18, 2026  
**Package:** `@ajaysoni7832/lean-ids-components`

---

## 🚀 What's New in v1.7.12

### 🐛 Bug Fixes

#### Select — Label container renders empty `<div>` when no label is set
- **Fixed ghost `<div>` spacing issue** — When `label` was empty or the dev used `display: hidden` workarounds, the `LabelContainer` div still rendered with its `margin-bottom` spacing, creating a blank gap. Now the entire container is suppressed when `showLabel={false}` or `label` is absent, in all three render paths (loading, empty, normal).

### ✨ Select Enhancements
- **`showLabel` prop** (boolean, default `true`) — Set to `false` to completely remove label DOM output; no empty `<div>` is rendered.
- **`labelPosition` prop** (`'top' | 'left'`, default `'top'`) — Set to `'left'` to place the label inline to the left of the input for horizontal form layouts.
- **`label` is now optional** — Previously a required `string`; now `string | undefined` so TypeScript no longer complains when no label is passed.

### 📦 Installation

```bash
npm install @ajaysoni7832/lean-ids-components@1.7.12 @ajaysoni7832/lean-ids-tokens@1.7.12
```

---

# Release Notes - Lean DS v1.7.11

**Release Date:** September 14, 2026  
**Package:** `@ajaysoni7832/lean-ids-components`

---

## 🚀 What's New in v1.7.11

### 🐛 Bug Fixes

#### AdvancedTable — Server-Side Column Search (critical fix)
- **Fixed stale closure bug** — Typing "AED" now correctly fires `onColumnSearch` with `{ col: 'AED' }` instead of three separate single-character calls (`{ col: 'a' }`, `{ col: 'e' }`, `{ col: 'd' }`).
- **Fixed input not showing typed text** — The column search input now shows typed characters immediately on every keystroke, without waiting for a prop round-trip from the parent.

### ✨ AdvancedTable Enhancements
- **`columnSearchDebounceMs` prop** — Debounce delay before `onColumnSearch` fires (default: 300 ms). Prevents an API call on every keystroke. Set to `0` to disable debouncing.
- **External column search reset** — Passing an updated `columnSearches` prop (e.g. `{}` to clear all filters) now correctly resets all column search inputs via a shallow-equality sync effect.

### 📦 Installation

```bash
npm install @ajaysoni7832/lean-ids-components@1.7.11 @ajaysoni7832/lean-ids-tokens@1.7.11
```

---

# Release Notes - Lean DS v1.7.10

**Release Date:** September 10, 2026  
**Package:** `@ajaysoni7832/lean-ids-components`

---

## 🚀 What's New in v1.7.10

### ✨ Table Component Enhancements
- **errorDescription** - Customizable error state description text (default: "There was a problem loading the table data.")
- **errorIcon** - Custom ReactNode for the error state icon (replaces default ErrorIcon)
- **errorActionLabel** - Custom label for the error state action button (default: "Retry")
- **onErrorAction** - Handler for the error action button; when provided, button is shown
- **errorStateContent** - Fully custom error state UI — replaces the entire default error layout
- **emptyStateContent** - Fully custom empty state UI — replaces the entire default empty layout

### ✨ Drawer Component Enhancements
- **showCloseButton** - Toggle close button visibility (default: `true`)
- **headerActions** - ReactNode slot injected into the header alongside the title
- **footerStart / footerEnd** - Custom content slots at the start and end of the footer
- **ReactNode title & description** - Both props now accept JSX/ReactNode, not just strings

### ✨ Pagination Enhancements
- **showPageSizeSelector** - Show or hide the page size dropdown (default: `true`)

### ✨ Select Enhancements
- Prop and story improvements for better developer experience

### 🔧 NestedMenuOverlay
- Bug fixes and stability improvements

---

## 📦 Installation

```bash
npm install @ajaysoni7832/lean-ids-components@1.7.10 @ajaysoni7832/lean-ids-tokens@1.7.10
```

---

# Release Notes - Lean DS v1.7.8

**Release Date:** August 19, 2026  
**Package:** `@ajaysoni7832/lean-ids-components`

---

## 🚀 What's New in v1.7.8

### ✨ Component Enhancements
- **Checkbox** - Added `indeterminate` prop: shows minus icon and sets `aria-checked="mixed"` for "select all" table scenarios (WCAG 2.1 AA compliant)
- **Select** - Added `onSearchInput` (immediate keystroke callback), `searchDebounceDelay`, and virtual scrolling support for large datasets (Pillar 7 performance props)
- **Accordion** - New `headingVariant`, `headingWeight`, and `expandIconPosition` props for flexible heading customization
- **Drawer** - Complete refactor with polymorphic `as` prop and extended content/layout API
- **Table** - Added `TableGroupHeader` component and `types` module; refactored composition and template stories
- **BarChart / DonutChart** - Props and styles enhancements
- **AlertBanner, SideNavigation, Toast** - Story improvements and accessibility refinements

### 🔧 Developer Experience
- Removed redundant markdown documentation files, keeping the repository lean
- Updated Figma token parsing script
- Version synchronization across all packages

---

## 📦 Installation

```bash
npm install @ajaysoni7832/lean-ids-components@1.7.8 @ajaysoni7832/lean-ids-tokens@1.7.8
```

---

# Release Notes - Lean DS v1.7.7

**Release Date:** August 3, 2026  
**Package:** `@ajaysoni7832/lean-ids-components`

---

## 🚀 What's New in v1.7.7

### 🎉 New Components
- **ProgressBar** - New component with linear/circular variants, 4 sizes (xs, sm, md, lg), label positioning, and smooth animations
- **SegmentController** - New iOS-style segmented control with single/multi-select modes, width control, and full accessibility support

### ✨ Component Enhancements
- **Tabs** - Complete refactor with forwardRef, polymorphic 'as' prop, icon support, and enhanced accessibility
- **Table Components** - Improved Table, TableHeader, and TableCell with column resizing and width controls
- **SideNavigation** - Enhanced with better icon handling and state management
- **AlertBanner, Badge, Chip** - Applied Component Maturity Checklist improvements

### 🔧 Developer Experience
- **Pre-Deployment Workflow** - Added comprehensive deployment validation script with 9-phase checks
- **Documentation Updates** - Added DEPLOYMENT_WORKFLOW.md for complete release process
- **Version Synchronization** - Improved version consistency across all packages

### 📚 Documentation
- **New:** DEPLOYMENT_WORKFLOW.md - Complete step-by-step deployment guide
- **Enhanced:** Pre-deployment script now validates Storybook documentation updates
- **Updated:** Storybook updates page now shows v1.7.7

### 🔧 Technical Improvements
- Version synchronization across all packages
- Improved deployment validation process
- Enhanced Storybook documentation workflow

---

## 📦 Installation

```bash
npm install @ajaysoni7832/lean-ids-components@1.7.7 @ajaysoni7832/lean-ids-tokens@1.7.7
```

---

# Release Notes - Lean DS v1.7.6

**Release Date:** July 22, 2026  
**Package:** `@ajaysoni7832/lean-ids-components`

---

## � Component Maturity Initiative - Complete Refactoring

**MAJOR RELEASE** - This is a comprehensive refactoring effort where we applied the Component Maturity Checklist to 14+ core components, bringing them all to enterprise-grade standards.

---

## 🎉 What's New

### ✨ Component Refactoring (14+ Components)

All refactored components now include:
- **Typography Component** - Zero custom styled text
- **Token-Based Styling** - Zero hardcoded pixels or colors
- **8 States** - Default, Hover, Focus, Active, Disabled, Loading, Error, Empty
- **Accessibility** - ARIA attributes, keyboard navigation, focus management
- **forwardRef + Polymorphic** - Ref forwarding and 'as' prop support
- **Multiple Override Points** - className, style props for customization

#### Components Refactored:
1. **Tooltip** - Fixed infinite loop, Storybook action spies
2. **Checkbox** - Complete refactor with error state, token-based sizing
3. **RadioButton** - Complete refactor with 8 states, accessibility
4. **Toggle** - Complete refactor with loading/error states
5. **MenuItem** - Alignment fixes, ChildrenArrow component
6. **NestedMenuOverlay** - Light/dark mode, disabled state
7. **MetricCard** - Complete refactor with design preservation
8. **BarChart** - X-axis alignment, Storybook actions
9. **Button** - Typography integration, token-based sizing
10. **Modal** - Storybook Typography cleanup
11. **InputField** - Typography integration, error state
12. **Textarea** - Typography integration, error state
13. **Select** - Typography integration, error state
14. **Footer** - Typography integration, responsive layout
15. **Table** - COMPLETE REFACTOR (see below)

### 🆕 Table Component - Complete Refactor

The Table component received a comprehensive overhaul:

#### ✅ Component Maturity Checklist - All 6 Pillars
- **forwardRef** - Component exposes root DOM node via ref
- **Polymorphic 'as' prop** - Can render as any HTML element
- **8 States** - Added error state with banner, enhanced loading/empty
- **Typography** - All text uses Typography component
- **Token-Based** - Zero hardcoded pixels or colors
- **Accessibility** - ARIA attributes, keyboard navigation (Escape, Ctrl+A)

#### ✅ New Features
- **Standalone TableRow Component** - Independent, composable table row
- **Error State** - New `isInvalid` and `errorMessage` props
- **Multiple Override Points** - `scrollContainerClassName`, `emptyStateClassName`
- **Enhanced Storybook** - ErrorState, LoadingState, ForwardRef, PolymorphicAs stories

### 🎨 New Styled Components

**BarChart.styles.ts** (NEW FILE)
- Complete styled components for BarChart
- Vertical and horizontal variants
- Token-based styling throughout

**MetricCard.styles.ts** (NEW FILE)
- Complete styled components for MetricCard
- Card variants (basic, filled, set)
- Progress bars, change indicators

### 📚 New Documentation

**Component Maturity Checklist**
- Location: `COMPONENT_MATURITY_CHECKLIST.md`
- 6 Pillars: API & Composition, Layout & Responsiveness, Overrides & Theming, States & Behavior, Accessibility, Storybook

**Table Documentation** (4 NEW FILES)
- `COLUMN_WIDTH_GUIDE.md` - Column width behavior
- `STANDALONE_COMPONENTS_GUIDE.md` - Custom table compositions
- `TABLE_REFACTOR_SUMMARY.md` - Complete refactor details
- `CustomTableComposition.stories.tsx` - Examples

### 🐛 Bug Fixes

1. **Tooltip** - Fixed infinite loop in useEffect dependencies
2. **Checkbox** - Fixed 24px sizing issue and error icon color
3. **MenuItem** - Fixed vertical alignment of icon and text
4. **BarChart** - Fixed X-axis label alignment
5. **Table** - Fixed column width behavior and header alignment
6. **DonutChart** - Fixed TypeScript type issues

### 📊 Statistics

- **Components Refactored:** 14+
- **Files Modified:** 70+
- **New Files Created:** 50+
- **Lines Changed:** 5,000+
- **Documentation Pages:** 20+

---

## ⚠️ Migration Notes

### Typography Component Usage

All components now use the Typography component. If you have custom implementations:

```tsx
// Before
<div style={{ fontSize: '14px', fontWeight: 600 }}>Text</div>

// After
<Typography variant="body" weight="semibold">Text</Typography>
```

### Token-Based Styling

Hardcoded values are deprecated:

```tsx
// Before
const StyledDiv = styled.div`
  padding: 16px;
  color: #333333;
`;

// After
const StyledDiv = styled.div`
  padding: ${({ theme }) => theme.spacing[4]};
  color: ${({ theme }) => theme.colors.palette.neutral[900]};
`;
```

### Table Component New Props

```tsx
// Error state
<Table
  data={data}
  columns={columns}
  isInvalid={hasError}
  errorMessage="Failed to load data"
/>
```

---

## ⚠️ Breaking Changes

None! This release is fully backward compatible.

**What Changed:**
```json
// Before (v1.6.x)
"dependencies": {
  "styled-components": "^6.1.15"
}

// After (v1.7.0)
"peerDependencies": {
  "styled-components": "^6.0.0"
}
```

**Migration Required:**

Users must now install `styled-components` manually:

```bash
npm install styled-components
```

**Why This Change?**

1. **Prevents Conflicts** - Ensures single styled-components instance
2. **Standard Practice** - All major component libraries do this
3. **Smaller Bundles** - styled-components not bundled in package
4. **Version Flexibility** - Users control their styled-components version

**Impact:** Low - Most projects already have styled-components installed

---

## 📦 Installation

### New Projects

```bash
npm install @ajaysoni7832/lean-ids-components@1.7.0 @ajaysoni7832/lean-ids-tokens styled-components
```

### Upgrading from v1.6.x

```bash
# 1. Update package
npm install @ajaysoni7832/lean-ids-components@1.7.0

# 2. Install styled-components (if not already installed)
npm install styled-components

# 3. No code changes needed!
```

---

## 🚀 Quick Start

### Basic Setup

```tsx
import { ThemeProvider } from 'styled-components';
import { carelonTheme } from '@ajaysoni7832/lean-ids-tokens';
import { Button } from '@ajaysoni7832/lean-ids-components';

function App() {
  return (
    <ThemeProvider theme={carelonTheme}>
      <Button variant="primary">Click me</Button>
    </ThemeProvider>
  );
}
```

### Next.js Setup

```tsx
// app/providers.tsx
'use client';

import { ThemeProvider } from 'styled-components';
import { carelonTheme } from '@ajaysoni7832/lean-ids-tokens';

export function Providers({ children }) {
  return (
    <ThemeProvider theme={carelonTheme}>
      {children}
    </ThemeProvider>
  );
}

// app/layout.tsx
import { Providers } from './providers';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

// next.config.js
module.exports = {
  compiler: {
    styledComponents: true,
  },
};
```

📖 **See [FRAMEWORK_SUPPORT.md](./FRAMEWORK_SUPPORT.md) for complete guides**

---

## 🔧 Technical Improvements

### Package Configuration
- ✅ Added modern `exports` field for better module resolution
- ✅ Added `sideEffects: false` for tree-shaking
- ✅ Externalized styled-components in build output

### Build System
- ✅ Verified SSR safety (no window/document at import time)
- ✅ Proper TypeScript types maintained
- ✅ Optimized bundle output

---

## 📚 Documentation Updates

### New Documentation
- **FRAMEWORK_SUPPORT.md** - Complete framework setup guides
- **NEXT_JS_TEST_RESULTS.md** - Test results and findings
- **FRAMEWORK_COMPATIBILITY_COMPLETE.md** - Implementation details
- **This file** - Release notes!

### Updated Documentation
- **README.md** - Added framework compatibility section
- **README.md** - Updated installation instructions
- **README.md** - Added Table component features
- **CHANGELOG.md** - Complete v1.7.0 changelog

---

## 🎯 Benefits

### For Developers
- ✅ **Works Everywhere** - Use with any React framework
- ✅ **No Conflicts** - Single styled-components instance
- ✅ **Better DX** - Clear setup guides for each framework
- ✅ **Type Safe** - Full TypeScript support

### For Users
- ✅ **Faster Loads** - Smaller bundle sizes
- ✅ **Better Performance** - Optimized tree-shaking
- ✅ **More Features** - Enhanced Table component

---

## 🐛 Bug Fixes

### Table Component
- Fixed "select all" checkbox rendering in header
- Fixed selection border height (now full 72px)
- Improved sort direction visual feedback

---

## 📊 Component Updates

### Table Component

**New Props:**

```tsx
// TableToolbar
showGlobalSearch?: boolean;
globalSearchValue?: string;
onGlobalSearchChange?: (value: string) => void;
globalSearchPlaceholder?: string;

// TableHeader
sortDirection?: 'asc' | 'desc' | 'none'; // Now affects background color
```

**Usage Example:**

```tsx
<Table
  columns={columns}
  data={data}
  selectable={true}
  showGlobalSearch={true}
  onGlobalSearchChange={(value) => setSearch(value)}
/>
```

---

## 🔄 Migration Guide

### From v1.6.x to v1.7.0

#### Step 1: Update Package
```bash
npm install @ajaysoni7832/lean-ids-components@1.7.0
```

#### Step 2: Install styled-components (if needed)
```bash
npm install styled-components
```

#### Step 3: Verify Setup
```tsx
// Should work without any code changes!
import { Button } from '@ajaysoni7832/lean-ids-components';
```

#### Step 4: (Optional) Framework-Specific Setup
If using Next.js, see [FRAMEWORK_SUPPORT.md](./FRAMEWORK_SUPPORT.md) for optimal configuration.

---

## ✅ Testing

### Verified Compatibility
- ✅ Next.js 16.x (App Router)
- ✅ Next.js 14.x (Pages Router)
- ✅ Vite 6.x
- ✅ Create React App 5.x
- ✅ TypeScript 5.x
- ✅ React 18.x & 19.x

### SSR Testing
- ✅ All components render server-side
- ✅ No hydration errors
- ✅ Proper theme context

---

## 📞 Support

### Documentation
- [README.md](./packages/components/README.md) - Getting started
- [FRAMEWORK_SUPPORT.md](./FRAMEWORK_SUPPORT.md) - Framework guides
- [AI_GUIDELINES.md](./AI_GUIDELINES.md) - AI assistant setup
- [CHANGELOG.md](./CHANGELOG.md) - Full changelog

### Issues
- Report bugs on GitHub/Bitbucket
- Contact: ajay@carelon.com

---

## 🎉 Thank You!

Thank you for using Lean DS! This release represents a major step forward in framework compatibility and developer experience.

**Happy coding!** 🚀

---

## Next Steps

1. ✅ **Upgrade** - Update to v1.7.0
2. ✅ **Install** - Add styled-components if needed
3. ✅ **Configure** - Set up for your framework (if using Next.js)
4. ✅ **Explore** - Try the new Table features
5. ✅ **Share** - Tell your team about the update!
