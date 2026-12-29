/**
 * Card Styled Components
 * All values come from design tokens — no hardcoded pixels or colors.
 * Uses logical properties (inline/block) so the layout mirrors correctly in RTL.
 */

import styled, { css, DefaultTheme } from 'styled-components';
import {
  CardActionsPlacement,
  CardFooterAlign,
  CardHeaderAlign,
  CardHeaderVerticalAlign,
  CardMediaPosition,
  CardOrientation,
  CardPadding,
  CardSize,
  CardVariant,
} from './Card.types';

// ============================================================================
// TOKEN HELPERS
// ============================================================================

export const paddingToken = (theme: DefaultTheme, padding: CardPadding) =>
  ({
    none: '0',
    small: theme.spacing[5],
    medium: theme.spacing[7],
    large: theme.spacing[10],
  })[padding];

export const gapToken = (theme: DefaultTheme, size: CardSize) =>
  ({
    small: theme.spacing[3],
    medium: theme.spacing[5],
    large: theme.spacing[7],
  })[size];

const flexAlign = (align: CardHeaderAlign | CardHeaderVerticalAlign | CardFooterAlign) =>
  align === 'start' ? 'flex-start' : align === 'end' ? 'flex-end' : align;

/**
 * Pointer events are disabled on content of clickable/selectable cards so clicks reach the
 * overlay; these selectors re-enable them for nested interactive controls.
 */
const INTERACTIVE_DESCENDANTS =
  'a, button, input, select, textarea, label, summary, [tabindex], [role="button"], [role="link"], [role="checkbox"], [role="switch"], [role="combobox"], [role="listbox"], [role="option"], [role="menu"], [role="menuitem"], [role="tab"], [role="slider"], [contenteditable="true"], [data-card-interactive]';

// ============================================================================
// ROOT
// ============================================================================

interface RootProps {
  $variant: CardVariant;
  $nested: boolean;
  $interactive: boolean;
  $selected: boolean;
  $disabled: boolean;
  $invalid: boolean;
  $orientation: CardOrientation;
  $fullHeight?: boolean;
  $width?: string;
  $maxWidth?: string;
  $minWidth?: string;
  $height?: string;
  $mediaWidth: string;
}

const variantStyles = (theme: DefaultTheme, variant: CardVariant, nested: boolean) => {
  const { semantic, palette } = theme.colors;
  switch (variant) {
    case 'elevated':
      return css`
        background: ${palette.neutral[50]};
        border-color: transparent;
        box-shadow: ${nested ? theme.shadows.xs : theme.shadows.sm};
      `;
    case 'filled':
      return css`
        background: ${semantic.background.tertiary};
        border-color: transparent;
      `;
    case 'ghost':
      return css`
        background: transparent;
        border-color: transparent;
      `;
    default:
      return css`
        background: ${palette.neutral[50]};
        border-color: ${semantic.border.default};
      `;
  }
};

export const CardRoot = styled.div<RootProps>`
  position: relative;
  display: flex;
  flex-direction: ${({ $orientation }) => ($orientation === 'horizontal' ? 'row' : 'column')};
  flex-wrap: ${({ $orientation }) => ($orientation === 'horizontal' ? 'wrap' : 'nowrap')};
  box-sizing: border-box;
  width: ${({ $width }) => $width || 'auto'};
  max-width: ${({ $maxWidth }) => $maxWidth || 'none'};
  min-width: ${({ $minWidth }) => $minWidth || '0'};
  height: ${({ $height, $fullHeight }) => $height || ($fullHeight ? '100%' : 'auto')};
  /* Transparent borders stay visible in Windows High Contrast / forced-colors mode */
  border: ${({ theme }) => theme.borderWidth[1]} solid transparent;
  border-radius: ${({ theme, $nested }) => ($nested ? theme.borderRadius.sm : theme.borderRadius.md)};
  color: ${({ theme }) => theme.colors.semantic.text.primary};
  --lean-card-media-size: ${({ $mediaWidth }) => $mediaWidth};
  transition: border-color 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease;

  ${({ theme, $variant, $nested }) => variantStyles(theme, $variant, $nested)}

  ${({ $interactive, $disabled, $variant, theme }) =>
    $interactive &&
    !$disabled &&
    css`
      cursor: pointer;

      &:hover {
        border-color: ${$variant === 'outlined' ? theme.colors.semantic.border.hover : 'transparent'};
        box-shadow: ${$variant === 'elevated' ? theme.shadows.md : theme.shadows.sm};
      }

      &:has(> [data-card-overlay]:active) {
        box-shadow: ${theme.shadows.xs};
        background: ${$variant === 'filled' ? theme.colors.palette.neutral[300] : theme.colors.semantic.background.tertiary};
      }
    `}

  ${({ $selected, theme }) =>
    $selected &&
    css`
      &&& {
        border-color: ${theme.colors.semantic.interactive.default};
        box-shadow: inset 0 0 0 ${theme.borderWidth[1]} ${theme.colors.semantic.interactive.default};
        background: ${theme.colors.semantic.background.primary};
      }
    `}

  ${({ $invalid, theme }) =>
    $invalid &&
    css`
      &&& {
        border-color: ${theme.colors.semantic.border.error};
      }
    `}

  ${({ $disabled }) =>
    $disabled &&
    css`
      opacity: 0.5;
      cursor: not-allowed;

      & > * {
        pointer-events: none;
      }
    `}

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

// ============================================================================
// INTERACTIVE OVERLAY (native <button> / <a> stretched over the card)
// ============================================================================

export const Overlay = styled.button`
  position: absolute;
  inset: 0;
  z-index: 0;
  margin: 0;
  padding: 0;
  border: none;
  border-radius: inherit;
  background: transparent;
  appearance: none;
  cursor: inherit;
  color: inherit;
  font: inherit;

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.semantic.focus.indicator};
    outline-offset: 2px;
  }

  &:focus:not(:focus-visible) {
    outline: none;
  }

  &:disabled,
  &[aria-disabled='true'] {
    cursor: not-allowed;
  }
`;

// ============================================================================
// CONTENT (header + body + footer)
// ============================================================================

export const Content = styled.div<{
  $padding: CardPadding;
  $size: CardSize;
  $interactive: boolean;
  $orientation: CardOrientation;
  $reserveIndicator?: boolean;
}>`
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  /* Horizontal: content takes remaining space and wraps below media when narrower than 16rem */
  flex: ${({ $orientation }) => ($orientation === 'horizontal' ? '999 1 16rem' : '1 1 auto')};
  min-width: 0;
  box-sizing: border-box;
  --lean-card-padding: ${({ theme, $padding }) => paddingToken(theme, $padding)};
  --lean-card-gap: ${({ theme, $size }) => gapToken(theme, $size)};
  padding: var(--lean-card-padding);
  gap: var(--lean-card-gap);

  /* Keep content clear of the floating selection indicator */
  ${({ $reserveIndicator, theme }) =>
    $reserveIndicator &&
    css`
      padding-inline-end: calc(${theme.spacing[3]} + ${theme.spacing[7]} + ${theme.spacing[3]});
    `}

  ${({ $interactive }) =>
    $interactive &&
    css`
      pointer-events: none;

      & :is(${INTERACTIVE_DESCENDANTS}) {
        pointer-events: auto;
      }
    `}
`;

// ============================================================================
// MEDIA
// ============================================================================

export const Media = styled.div<{
  $orientation: CardOrientation;
  $position: CardMediaPosition;
  $aspectRatio?: string;
  $interactive: boolean;
}>`
  position: relative;
  z-index: 1;
  display: flex;
  overflow: hidden;
  box-sizing: border-box;
  border-radius: inherit;
  aspect-ratio: ${({ $aspectRatio }) => $aspectRatio || 'auto'};
  order: ${({ $position }) => ($position === 'end' ? 2 : 0)};
  pointer-events: ${({ $interactive }) => ($interactive ? 'none' : 'auto')};

  ${({ $orientation, $position }) =>
    $orientation === 'horizontal'
      ? css`
          flex: 1 1 var(--lean-card-media-size);
          ${$position === 'start'
            ? 'border-start-end-radius: 0; border-end-end-radius: 0;'
            : 'border-start-start-radius: 0; border-end-start-radius: 0;'}
        `
      : css`
          width: 100%;
          ${$position === 'start'
            ? 'border-end-start-radius: 0; border-end-end-radius: 0;'
            : 'border-start-start-radius: 0; border-start-end-radius: 0;'}
        `}

  & > img,
  & > video,
  & > picture,
  & > svg,
  & > canvas {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

// ============================================================================
// HEADER
// ============================================================================

const fullBleed = css`
  margin-inline: calc(-1 * var(--lean-card-padding));
  padding-inline: var(--lean-card-padding);
`;

export const Header = styled.div<{
  $verticalAlign: CardHeaderVerticalAlign;
  $divider: boolean;
}>`
  display: flex;
  flex-wrap: wrap;
  align-items: ${({ $verticalAlign }) => flexAlign($verticalAlign)};
  gap: ${({ theme }) => theme.spacing[3]};
  min-width: 0;

  ${({ $divider, theme }) =>
    $divider &&
    css`
      ${fullBleed}
      padding-block-end: var(--lean-card-gap);
      border-block-end: ${theme.borderWidth[1]} solid ${theme.colors.semantic.border.default};
    `}
`;

export const HeaderMain = styled.div<{ $actionsPlacement: CardActionsPlacement }>`
  display: flex;
  align-items: inherit;
  gap: ${({ theme }) => theme.spacing[3]};
  flex: 1 1 10rem;
  min-width: 0;
  order: ${({ $actionsPlacement }) => ($actionsPlacement === 'start' ? 1 : 0)};
`;

export const Leading = styled.div`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 auto;
  min-width: ${({ theme }) => theme.spacing[7]};
  min-height: ${({ theme }) => theme.spacing[7]};
  color: ${({ theme }) => theme.colors.semantic.text.secondary};
`;

export const TitleBlock = styled.div<{ $align: CardHeaderAlign }>`
  display: flex;
  flex-direction: column;
  align-items: ${({ $align }) => flexAlign($align)};
  text-align: ${({ $align }) => $align};
  gap: ${({ theme }) => theme.spacing[1]};
  flex: 1 1 auto;
  min-width: 0;
`;

export const TitleRow = styled.div<{ $align: CardHeaderAlign }>`
  display: flex;
  align-items: center;
  justify-content: ${({ $align }) => flexAlign($align)};
  gap: ${({ theme }) => theme.spacing[1]};
  max-width: 100%;
  min-width: 0;
`;

export const Actions = styled.div<{ $placement: CardActionsPlacement }>`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${({ theme }) => theme.spacing[3]};
  flex: 0 0 auto;
  max-width: 100%;

  ${({ $placement }) =>
    $placement === 'bottom'
      ? css`
          flex-basis: 100%;
          order: 2;
        `
      : $placement === 'start'
        ? css`
            order: 0;
          `
        : css`
            order: 1;
            margin-inline-start: auto;
          `}
`;

export const InfoButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 auto;
  width: ${({ theme }) => theme.spacing[7]};
  height: ${({ theme }) => theme.spacing[7]};
  padding: 0;
  border: none;
  border-radius: ${({ theme }) => theme.borderRadius.full};
  background: transparent;
  color: ${({ theme }) => theme.colors.semantic.text.secondary};
  cursor: pointer;

  &:hover {
    color: ${({ theme }) => theme.colors.semantic.text.primary};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.semantic.focus.indicator};
    outline-offset: 2px;
  }
`;

export const clampStyle = (lines?: number) =>
  lines
    ? {
        display: '-webkit-box',
        WebkitLineClamp: lines,
        WebkitBoxOrient: 'vertical' as const,
        overflow: 'hidden',
      }
    : undefined;

// ============================================================================
// SELECTION INDICATOR
// ============================================================================

export const SelectionIndicator = styled.span<{ $selected: boolean; $floating?: boolean }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 auto;
  width: ${({ theme }) => theme.spacing[7]};
  height: ${({ theme }) => theme.spacing[7]};
  color: ${({ theme }) => theme.colors.semantic.interactive.default};
  pointer-events: none;

  ${({ $floating }) =>
    $floating &&
    css`
      position: absolute;
      z-index: 2;
      inset-block-start: ${({ theme }) => theme.spacing[3]};
      inset-inline-end: ${({ theme }) => theme.spacing[3]};
    `}

  ${({ $selected, theme }) =>
    !$selected &&
    css`
      &::before {
        content: '';
        box-sizing: border-box;
        width: 83%;
        height: 83%;
        border: ${theme.borderWidth[2]} solid ${theme.colors.semantic.border.hover};
        border-radius: ${theme.borderRadius.full};
        background: ${theme.colors.palette.neutral[50]};
      }
    `}
`;

// ============================================================================
// BODY
// ============================================================================

export const Body = styled.div<{ $maxHeight?: string }>`
  flex: 1 1 auto;
  min-width: 0;
  min-height: 0;

  ${({ $maxHeight, theme }) =>
    $maxHeight &&
    css`
      max-height: ${$maxHeight};
      overflow-y: auto;

      &:focus-visible {
        outline: 2px solid ${theme.colors.semantic.focus.indicator};
        outline-offset: 2px;
      }
    `}
`;

export const ErrorBlock = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${({ theme }) => theme.spacing[3]};
  padding: ${({ theme }) => `${theme.spacing[3]} ${theme.spacing[5]}`};
  border: ${({ theme }) => `${theme.borderWidth[1]} solid ${theme.colors.semantic.border.error}`};
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  background: ${({ theme }) => theme.colors.palette.error[50]};
  color: ${({ theme }) => theme.colors.semantic.text.error};
`;

export const ErrorText = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing[3]};
  flex: 1 1 12rem;
  min-width: 0;
`;

// ============================================================================
// FOOTER
// ============================================================================

export const Footer = styled.div<{ $align: CardFooterAlign; $divider: boolean }>`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: ${({ $align }) => flexAlign($align)};
  gap: ${({ theme }) => theme.spacing[3]};
  min-width: 0;

  ${({ $divider, theme }) =>
    $divider &&
    css`
      ${fullBleed}
      padding-block-start: var(--lean-card-gap);
      border-block-start: ${theme.borderWidth[1]} solid ${theme.colors.semantic.border.default};
    `}
`;

// ============================================================================
// LOADING OVERLAY
// ============================================================================

export const LoadingOverlay = styled.div`
  position: absolute;
  inset: 0;
  z-index: 3;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: inherit;
  background: ${({ theme }) => `${theme.colors.palette.neutral[50]}CC`};
`;
