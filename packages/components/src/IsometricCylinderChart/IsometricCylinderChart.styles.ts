import styled from 'styled-components';

// ============================================================================
// CHART CONTAINER
// ============================================================================

export const ChartContainer = styled.div<{
  $width?: string;
  $maxWidth?: string;
  $minWidth?: string;
  $disabled?: boolean;
}>`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing[4]};
  width: ${({ $width }) => $width || '100%'};
  max-width: ${({ $maxWidth }) => $maxWidth || '100%'};
  min-width: ${({ $minWidth }) => $minWidth || '0'};
  opacity: ${({ $disabled }) => ($disabled ? 0.5 : 1)};
  cursor: ${({ $disabled }) => ($disabled ? 'not-allowed' : 'default')};
`;

// ============================================================================
// HEADER
// ============================================================================

export const ChartHeader = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing[2]};
`;

export const InfoIconButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: ${({ theme }) => theme.spacing[7]};
  height: ${({ theme }) => theme.spacing[7]};
  background: transparent;
  border: none;
  cursor: pointer;
  color: ${({ theme }) => theme.colors.semantic.text.secondary};
  padding: 0;

  &:hover {
    color: ${({ theme }) => theme.colors.semantic.text.primary};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.semantic.focus.indicator};
    outline-offset: 2px;
    border-radius: ${({ theme }) => theme.borderRadius.sm};
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

// ============================================================================
// DRAWING AREA
// ============================================================================

export const ChartArea = styled.div<{ $height: string; $disabled?: boolean }>`
  display: flex;
  width: 100%;
  height: ${({ $height }) => $height};
  min-height: 0;
  pointer-events: ${({ $disabled }) => ($disabled ? 'none' : 'auto')};
`;

export const ChartSvg = styled.svg`
  flex: 1;
  width: 100%;
  height: 100%;
  overflow: visible;
`;

export const Cylinder = styled.g<{ $interactive: boolean }>`
  cursor: ${({ $interactive }) => ($interactive ? 'pointer' : 'default')};
  transition: opacity 0.2s ease;

  &:hover {
    opacity: 0.85;
  }

  &:active {
    opacity: 0.7;
  }

  &:focus {
    outline: none;
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.semantic.focus.indicator};
    outline-offset: 2px;
  }
`;

// ============================================================================
// STATES
// ============================================================================

export const StateContainer = styled.div<{ $height: string; $isError?: boolean }>`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing[2]};
  padding: ${({ theme }) => theme.spacing[8]};
  min-height: ${({ $height }) => $height};
  text-align: center;
  color: ${({ theme, $isError }) =>
    $isError ? theme.colors.semantic.text.error : theme.colors.semantic.text.secondary};
`;
