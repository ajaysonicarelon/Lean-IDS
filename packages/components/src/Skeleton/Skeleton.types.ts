/**
 * Skeleton component types
 */

import { CSSProperties, ElementType, HTMLAttributes } from 'react';

export type SkeletonVariant = 'text' | 'rectangular' | 'circular';

export interface SkeletonProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  /**
   * Shape of the placeholder
   * @default 'text'
   */
  variant?: SkeletonVariant;

  /**
   * Width (any CSS length, e.g. '100%', '12rem', 'min(100%, 20rem)')
   * @default '100%' (text / rectangular), height value (circular)
   */
  width?: string;

  /**
   * Height (any CSS length). Text lines default to the 12px spacing token.
   */
  height?: string;

  /**
   * Number of text lines to render (text variant only). The last line is shortened.
   * @default 1
   */
  lines?: number;

  /**
   * Enable the pulse animation (automatically disabled for prefers-reduced-motion)
   * @default true
   */
  animate?: boolean;

  /**
   * Polymorphic root element
   * @default 'span'
   */
  as?: ElementType;

  /** Custom className for root element */
  className?: string;

  /** Custom inline styles for root element */
  style?: CSSProperties;
}
