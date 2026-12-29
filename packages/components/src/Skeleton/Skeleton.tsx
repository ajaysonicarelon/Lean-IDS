/**
 * Skeleton Component
 *
 * Shared placeholder primitive for loading content (used by Card).
 * - Decorative only: aria-hidden; pair with aria-busy on the loading region
 * - Token-based colors, spacing and radius
 * - Pulse animation disabled for prefers-reduced-motion users
 */

import { forwardRef } from 'react';
import styled, { css, keyframes } from 'styled-components';
import { SkeletonProps, SkeletonVariant } from './Skeleton.types';

const pulse = keyframes`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.45; }
`;

const Stack = styled.span`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing[3]};
  width: 100%;
`;

const Bone = styled.span<{ $variant: SkeletonVariant; $width?: string; $height?: string; $animate: boolean }>`
  display: block;
  flex-shrink: 0;
  background: ${({ theme }) => theme.colors.palette.neutral[300]};
  height: ${({ theme, $height }) => $height || theme.spacing[5]};
  width: ${({ $variant, $width, $height, theme }) =>
    $width || ($variant === 'circular' ? $height || theme.spacing[10] : '100%')};
  border-radius: ${({ theme, $variant }) =>
    $variant === 'circular' ? theme.borderRadius.full : $variant === 'text' ? theme.borderRadius.xs : theme.borderRadius.sm};
  ${({ $variant, $height, theme }) => $variant === 'circular' && css`height: ${$height || theme.spacing[10]};`}
  ${({ $animate }) =>
    $animate &&
    css`
      animation: ${pulse} 1.5s ease-in-out infinite;
    `}

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

export const Skeleton = forwardRef<HTMLSpanElement, SkeletonProps>(
  ({ variant = 'text', width, height, lines = 1, animate = true, as, className, style, ...restProps }, ref) => {
    if (variant === 'text' && lines > 1) {
      return (
        <Stack as={as} ref={ref} aria-hidden="true" className={className} style={style} {...restProps}>
          {Array.from({ length: lines }, (_, i) => (
            <Bone
              key={i}
              $variant="text"
              $width={i === lines - 1 ? '60%' : width}
              $height={height}
              $animate={animate}
            />
          ))}
        </Stack>
      );
    }

    return (
      <Bone
        as={as}
        ref={ref}
        aria-hidden="true"
        $variant={variant}
        $width={width}
        $height={height}
        $animate={animate}
        className={className}
        style={style}
        {...restProps}
      />
    );
  }
);

Skeleton.displayName = 'Skeleton';
