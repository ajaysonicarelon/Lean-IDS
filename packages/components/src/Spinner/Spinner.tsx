/**
 * Spinner Component
 *
 * Shared loading indicator primitive used by Modal, Card and other components.
 * - role="status" with a visually hidden label for screen readers
 * - Token-based sizes and colors
 * - Slows down (instead of stopping) for prefers-reduced-motion users
 */

import { forwardRef } from 'react';
import styled, { keyframes } from 'styled-components';
import { SpinnerProps, SpinnerSize } from './Spinner.types';

const spin = keyframes`
  to {
    transform: rotate(360deg);
  }
`;

const Root = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
`;

const Circle = styled.span<{ $size: SpinnerSize; $color?: string }>`
  display: block;
  width: ${({ theme, $size }) => ({ small: theme.spacing[7], medium: theme.spacing[10], large: theme.spacing[12] })[$size]};
  height: ${({ theme, $size }) => ({ small: theme.spacing[7], medium: theme.spacing[10], large: theme.spacing[12] })[$size]};
  border: ${({ theme, $size }) => `${$size === 'large' ? theme.borderWidth[4] : theme.borderWidth[2]} solid ${theme.colors.semantic.border.default}`};
  border-top-color: ${({ theme, $color }) => $color || theme.colors.palette.primary[600]};
  border-radius: 50%;
  animation: ${spin} 1s linear infinite;

  @media (prefers-reduced-motion: reduce) {
    animation-duration: 2.5s;
  }
`;

const VisuallyHidden = styled.span`
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
`;

export const Spinner = forwardRef<HTMLSpanElement, SpinnerProps>(
  ({ size = 'medium', label = 'Loading', color, as, className, style, ...restProps }, ref) => (
    <Root as={as} ref={ref} role="status" aria-live="polite" className={className} style={style} {...restProps}>
      <Circle $size={size} $color={color} aria-hidden="true" />
      <VisuallyHidden>{label}</VisuallyHidden>
    </Root>
  )
);

Spinner.displayName = 'Spinner';
