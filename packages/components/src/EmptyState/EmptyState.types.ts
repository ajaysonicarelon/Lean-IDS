/**
 * EmptyState component types
 */

import { CSSProperties, ElementType, HTMLAttributes, ReactNode } from 'react';

export type EmptyStateSize = 'small' | 'medium' | 'large';

export interface EmptyStateProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Optional icon/illustration shown above the text */
  icon?: ReactNode;

  /** Short heading, e.g. "No claims yet" */
  title?: ReactNode;

  /** Supporting message */
  description?: ReactNode;

  /** Optional call-to-action (Button, Link, etc.) */
  action?: ReactNode;

  /**
   * Controls padding and text scale
   * @default 'medium'
   */
  size?: EmptyStateSize;

  /**
   * Polymorphic root element
   * @default 'div'
   */
  as?: ElementType;

  /** Custom className for root element */
  className?: string;

  /** Custom inline styles for root element */
  style?: CSSProperties;
}
