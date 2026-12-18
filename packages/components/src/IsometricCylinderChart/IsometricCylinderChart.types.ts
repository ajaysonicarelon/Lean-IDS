/**
 * IsometricCylinderChart component types
 */

import { CSSProperties, ElementType, HTMLAttributes, ReactNode } from 'react';

/** Single cylinder data point */
export interface IsometricCylinderChartData {
  /** Label shown on (or below) the cylinder; each word is placed on its own line */
  label: string;
  /** Value that drives the cylinder height and is shown in the top cap */
  value: number;
  /** Optional colour override for this cylinder (hex, e.g. '#6222BC') */
  color?: string;
}

/** Where cylinder labels are rendered */
export type IsometricCylinderLabelPosition = 'inside' | 'below';

export interface IsometricCylinderChartProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'title' | 'onError'> {
  // ============================================================================
  // CORE PROPS
  // ============================================================================

  /** Chart title */
  title?: ReactNode;
  /** Array of cylinder data (rendered left to right, alternating low / raised) */
  data: IsometricCylinderChartData[];

  // ============================================================================
  // DISPLAY OPTIONS
  // ============================================================================

  /** Colour palette cycled through the cylinders (hex). Defaults to theme colours */
  colors?: string[];
  /** Base ring and connector colour. Defaults to theme primary-200 */
  ringColor?: string;
  /** Base ring and connector stroke width (px) */
  ringWidth?: number;
  /** Render labels centred on the cylinder body ('inside') or under the ring ('below') */
  labelPosition?: IsometricCylinderLabelPosition;
  /** Label colour when labelPosition is 'below'. Defaults to theme primary text colour */
  labelColor?: string;
  /** Index of the selected cylinder; all other cylinders are dimmed */
  selectedIndex?: number | null;
  /** Colour used for non-selected cylinders. Defaults to theme gray-400 */
  dimColor?: string;
  /** Apply the light-to-dark body shading that gives the cylinders their rounded look */
  shaded?: boolean;
  /** Format the value shown in the top cap and in the tooltip */
  valueFormatter?: (value: number) => string;
  /** Chart drawing area height (responsive units: rem, %, vh) */
  height?: string;
  /** Chart width (responsive units: rem, %, vw, min()) */
  width?: string;
  /** Maximum width (responsive units) */
  maxWidth?: string;
  /** Minimum width (responsive units) */
  minWidth?: string;

  // ============================================================================
  // INFO ICON
  // ============================================================================

  /** Show info icon next to the title */
  showInfoIcon?: boolean;
  /** Info icon click handler */
  onInfoClick?: () => void;
  /** Info icon tooltip content */
  infoTooltipContent?: string;

  // ============================================================================
  // STATES
  // ============================================================================

  /** Loading state */
  isLoading?: boolean;
  /** Loading message */
  loadingMessage?: string;
  /** Empty state (no data) */
  isEmpty?: boolean;
  /** Empty state message */
  emptyMessage?: string;
  /** Error state */
  isInvalid?: boolean;
  /** Error message */
  errorMessage?: string;
  /** Disabled state (no hover, click or keyboard interaction) */
  disabled?: boolean;

  // ============================================================================
  // EVENT CALLBACKS
  // ============================================================================

  /** Called when the chart renders successfully */
  onLoad?: () => void;
  /** Called when the chart enters the error state */
  onError?: (error: Error) => void;
  /** Called when a cylinder is clicked (or activated with Enter / Space). Makes cylinders buttons */
  onItemClick?: (item: IsometricCylinderChartData, index: number) => void;
  /** Called when a cylinder is hovered or focused */
  onItemHover?: (item: IsometricCylinderChartData, index: number) => void;

  // ============================================================================
  // CUSTOMIZATION SLOTS
  // ============================================================================

  /** Custom header render function */
  customHeader?: (title?: ReactNode) => ReactNode;
  /** Custom tooltip content for a cylinder (rendered inside the Lean IDS Tooltip) */
  customTooltip?: (item: IsometricCylinderChartData, index: number) => ReactNode;
  /** Custom empty state render function */
  customEmptyState?: () => ReactNode;
  /** Custom loading state render function */
  customLoadingState?: () => ReactNode;
  /** Custom error state render function */
  customErrorState?: (error?: string) => ReactNode;

  // ============================================================================
  // POLYMORPHISM & STYLING
  // ============================================================================

  /** Render root as a different element */
  as?: ElementType;
  /** Custom className for root container */
  className?: string;
  /** Custom inline styles for root container */
  style?: CSSProperties;
  /** Custom className for header */
  headerClassName?: string;
  /** Custom className for the chart drawing area */
  chartClassName?: string;
}
