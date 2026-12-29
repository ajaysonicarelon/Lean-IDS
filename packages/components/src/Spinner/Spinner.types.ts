/**
 * Spinner component types
 */

import { CSSProperties, ElementType, HTMLAttributes } from 'react';

export type SpinnerSize = 'small' | 'medium' | 'large';

export interface SpinnerProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  /**
   * Spinner size — small (16px), medium (24px), large (30px)
   * @default 'medium'
   */
  size?: SpinnerSize;

  /**
   * Accessible label announced to screen readers
   * @default 'Loading'
   */
  label?: string;

  /**
   * Color of the spinning arc (defaults to theme primary-600)
   */
  color?: string;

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
