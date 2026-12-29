/**
 * Card component types
 *
 * The Card supports two equivalent authoring styles:
 *   1. Props API     — <Card title="…" description="…" actions={…} footer={…}>body</Card>
 *   2. Compound API  — <Card><Card.Header …/><Card.Body>…</Card.Body><Card.Footer>…</Card.Footer></Card>
 */

import { CSSProperties, ElementType, HTMLAttributes, MouseEvent, ReactNode } from 'react';

// ============================================================================
// SHARED UNION TYPES
// ============================================================================

/** Visual surface style */
export type CardVariant = 'outlined' | 'elevated' | 'filled' | 'ghost';

/** Controls title/description scale and inner gaps */
export type CardSize = 'small' | 'medium' | 'large';

/** Inner padding scale ('none' for full-bleed content such as tables or charts) */
export type CardPadding = 'none' | 'small' | 'medium' | 'large';

/** Media + content direction */
export type CardOrientation = 'vertical' | 'horizontal';

/** Media placement — 'start' = top (vertical) / left (horizontal, LTR) */
export type CardMediaPosition = 'start' | 'end';

/** Horizontal alignment of the header title block */
export type CardHeaderAlign = 'start' | 'center' | 'end';

/** Where the header actions slot sits relative to the title block */
export type CardActionsPlacement = 'start' | 'end' | 'bottom';

/** Vertical alignment of header items (leading, title block, actions) */
export type CardHeaderVerticalAlign = 'start' | 'center' | 'end';

/** Footer content alignment */
export type CardFooterAlign = 'start' | 'center' | 'end' | 'space-between';

/** Loading presentation */
export type CardLoadingVariant = 'skeleton' | 'overlay';

/** Heading element used for the title */
export type CardTitleElement = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span' | 'div';

/** Context passed to customHeader / customFooter render functions */
export interface CardRenderContext {
  titleId: string;
  descriptionId: string;
  selected: boolean;
  disabled: boolean;
  isLoading: boolean;
}

// ============================================================================
// HEADER (shared between Card props and <Card.Header>)
// ============================================================================

export interface CardHeaderContentProps {
  /** Title text or node */
  title?: ReactNode;

  /** One-liner or paragraph shown below the title */
  description?: ReactNode;

  /** Clamp the title to N lines with ellipsis */
  titleLines?: number;

  /** Clamp the description to N lines with ellipsis */
  descriptionLines?: number;

  /**
   * Heading element for the title — pick the level that fits the page outline
   * @default 'h3'
   */
  titleAs?: CardTitleElement;

  /** Leading slot before the title block (icon, avatar, logo…) */
  leading?: ReactNode;

  /** Free slot for any controls: Button, Select, icons, Badge, text… */
  actions?: ReactNode;

  /** Text for an info icon rendered next to the title (shown as tooltip) */
  titleInfo?: string;

  /**
   * Accessible label for the info icon button
   * @default 'More information'
   */
  titleInfoLabel?: string;

  /** Called when the info icon is clicked */
  onTitleInfoClick?: (event: MouseEvent<HTMLButtonElement>) => void;

  /**
   * Horizontal alignment of the title block
   * @default 'start'
   */
  headerAlign?: CardHeaderAlign;

  /**
   * Placement of the actions slot
   * @default 'end'
   */
  actionsPlacement?: CardActionsPlacement;

  /**
   * Vertical alignment of leading / title block / actions
   * @default 'start'
   */
  headerVerticalAlign?: CardHeaderVerticalAlign;

  /** Custom className for the title */
  titleClassName?: string;

  /** Custom className for the description */
  descriptionClassName?: string;

  /** Custom className for the actions slot */
  actionsClassName?: string;
}

export interface CardHeaderProps
  extends Omit<CardHeaderContentProps, 'headerAlign' | 'headerVerticalAlign'>,
    Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Horizontal alignment of the title block @default 'start' */
  align?: CardHeaderAlign;

  /** Vertical alignment of header items @default 'start' */
  verticalAlign?: CardHeaderVerticalAlign;

  /** Draw a full-bleed divider under the header (defaults to Card `headerDivider`) */
  divider?: boolean;

  /** Custom content replacing the default title/description block (leading & actions still render) */
  children?: ReactNode;
}

// ============================================================================
// SUB-COMPONENT PROPS
// ============================================================================

export interface CardTitleProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode;
  /** Heading element @default 'h3' */
  as?: CardTitleElement;
  /** Clamp to N lines */
  lines?: number;
}

export interface CardDescriptionProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode;
  /** Clamp to N lines */
  lines?: number;
}

export interface CardActionsProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export interface CardBodyProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  /** Constrain the body height and make it scrollable (keyboard focusable) */
  maxHeight?: string;
}

export interface CardFooterProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  /** Footer alignment @default 'end' */
  align?: CardFooterAlign;
  /** Draw a full-bleed divider above the footer (defaults to Card `footerDivider`) */
  divider?: boolean;
}

export interface CardMediaProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  /** CSS aspect-ratio, e.g. '16 / 9' */
  aspectRatio?: string;
}

// ============================================================================
// CARD ROOT PROPS
// ============================================================================

export interface CardProps
  extends CardHeaderContentProps,
    Omit<HTMLAttributes<HTMLElement>, 'title' | 'onClick'> {
  // ==========================================================================
  // CONTENT & SLOTS
  // ==========================================================================

  /** Body content (props API) or Card.* sub-components (compound API) */
  children?: ReactNode;

  /** Footer content: Buttons, Badges, Chips, Select, text… */
  footer?: ReactNode;

  /**
   * Footer alignment
   * @default 'end'
   */
  footerAlign?: CardFooterAlign;

  /** Media slot (image, video, chart preview) rendered full-bleed */
  media?: ReactNode;

  /** Replace the whole header with custom content */
  customHeader?: ReactNode | ((ctx: CardRenderContext) => ReactNode);

  /** Replace the whole footer with custom content */
  customFooter?: ReactNode | ((ctx: CardRenderContext) => ReactNode);

  // ==========================================================================
  // POLYMORPHISM
  // ==========================================================================

  /**
   * Root element — 'section' | 'article' | 'li' | 'div' | any component
   * @default 'div' (gets role="group" when it has a title or aria-label)
   */
  as?: ElementType;

  // ==========================================================================
  // APPEARANCE
  // ==========================================================================

  /** Surface style @default 'outlined' */
  variant?: CardVariant;

  /** Text scale and gap @default 'medium' */
  size?: CardSize;

  /** Inner padding (defaults to `size`) */
  padding?: CardPadding;

  /** Media/content direction @default 'vertical' */
  orientation?: CardOrientation;

  /** Media placement @default 'start' */
  mediaPosition?: CardMediaPosition;

  /** Media width in horizontal orientation @default '40%' */
  mediaWidth?: string;

  /** Media aspect ratio, e.g. '16 / 9' */
  mediaAspectRatio?: string;

  /** Shorthand for headerDivider + footerDivider */
  dividers?: boolean;

  /** Full-bleed divider under the header */
  headerDivider?: boolean;

  /** Full-bleed divider above the footer */
  footerDivider?: boolean;

  /** Nested card styling (auto-detected when a Card is placed inside another Card) */
  nested?: boolean;

  // ==========================================================================
  // LAYOUT (NO HARDCODED PIXELS)
  // ==========================================================================

  /** Width (e.g. '100%', '20rem', 'min(100%, 30rem)') @default 'auto' */
  width?: string;

  /** Maximum width */
  maxWidth?: string;

  /** Minimum width */
  minWidth?: string;

  /** Height */
  height?: string;

  /** Stretch to fill parent height (equal-height cards in a grid row; footer sticks to bottom) */
  fullHeight?: boolean;

  /** Constrain body height and make it scrollable */
  bodyMaxHeight?: string;

  // ==========================================================================
  // INTERACTIVE — CLICKABLE
  // ==========================================================================

  /** Makes the whole card clickable (renders a native <button> overlay) */
  onClick?: (event: MouseEvent<HTMLElement>) => void;

  /** Makes the whole card a link (renders a native <a> overlay) */
  href?: string;

  /** Link target */
  target?: string;

  /** Link rel (defaults to 'noopener noreferrer' for target="_blank") */
  rel?: string;

  /** Custom link component, e.g. React Router / Next.js Link (receives href) */
  linkComponent?: ElementType;

  /**
   * Accessible name for the clickable/selectable card.
   * Defaults to the card title; required when there is no title.
   */
  actionLabel?: string;

  // ==========================================================================
  // INTERACTIVE — SELECTABLE
  // ==========================================================================

  /** Makes the card a toggle (aria-pressed) */
  selectable?: boolean;

  /** Controlled selected state */
  selected?: boolean;

  /** Uncontrolled initial selected state */
  defaultSelected?: boolean;

  /** Called when selected state changes */
  onSelectedChange?: (selected: boolean, event: MouseEvent<HTMLElement>) => void;

  /**
   * Show the check indicator in the top-end corner
   * @default true
   */
  showSelectionIndicator?: boolean;

  // ==========================================================================
  // STATES
  // ==========================================================================

  /** Disabled — blocks interaction and dims the card */
  disabled?: boolean;

  /** Loading state */
  isLoading?: boolean;

  /** Loading presentation @default 'skeleton' */
  loadingVariant?: CardLoadingVariant;

  /** Number of skeleton lines in the body @default 3 */
  skeletonLines?: number;

  /** Accessible loading label @default 'Loading' */
  loadingLabel?: string;

  /** Empty state */
  isEmpty?: boolean;

  /** Empty state title */
  emptyTitle?: ReactNode;

  /** Empty state message @default 'No content available' */
  emptyMessage?: ReactNode;

  /** Empty state icon */
  emptyIcon?: ReactNode;

  /** Empty state call-to-action */
  emptyAction?: ReactNode;

  /** Error state */
  isInvalid?: boolean;

  /** Error message @default 'Something went wrong' */
  errorMessage?: ReactNode;

  /** Shows a Retry button in the error state */
  onRetry?: () => void;

  /** Retry button label @default 'Retry' */
  retryLabel?: string;

  // ==========================================================================
  // OVERRIDES & THEMING
  // ==========================================================================

  className?: string;
  style?: CSSProperties;
  headerClassName?: string;
  bodyClassName?: string;
  footerClassName?: string;
  mediaClassName?: string;
  contentClassName?: string;
}
