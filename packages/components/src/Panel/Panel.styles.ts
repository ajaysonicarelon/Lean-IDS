import styled, { css } from 'styled-components';

export const PanelContainer = styled.section<{ $bordered: boolean }>`
  display: flex;
  flex-direction: column;
  min-height: 0;
  overflow: hidden;
  background-color: ${({ theme }) => theme.colors.semantic.background.secondary};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  ${({ $bordered, theme }) =>
    $bordered &&
    css`
      border: ${theme.borderWidth[1]} solid ${theme.colors.semantic.border.default};
    `}
`;

const sectionRow = css`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing[3]};
  padding: ${({ theme }) => `${theme.spacing[5]} ${theme.spacing[7]}`}; /* 12px 16px */
  flex-shrink: 0;
`;

export const PanelHeader = styled.div<{ $divider: boolean }>`
  ${sectionRow}
  ${({ $divider, theme }) =>
    $divider &&
    css`
      border-bottom: ${theme.borderWidth[1]} solid ${theme.colors.semantic.border.default};
    `}
`;

export const PanelTitle = styled.div`
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing[3]};
  color: ${({ theme }) => theme.colors.semantic.text.primary};
`;

export const PanelTitleIcon = styled.span`
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;
`;

export const PanelTools = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing[3]};
  flex-shrink: 0;
`;

export const PanelBody = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  min-height: 0;
  overflow: auto;
  padding: ${({ theme }) => theme.spacing[7]};
`;

export const PanelFooter = styled.div<{ $divider: boolean }>`
  ${sectionRow}
  ${({ $divider, theme }) =>
    $divider &&
    css`
      border-top: ${theme.borderWidth[1]} solid ${theme.colors.semantic.border.default};
    `}
`;

export const PanelFooterContent = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing[3]};
  flex: 1;
  min-width: 0;
`;

export const CloseButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: ${({ theme }) => theme.spacing[1]};
  background: none;
  border: none;
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  cursor: pointer;
  color: ${({ theme }) => theme.colors.semantic.text.primary};
  transition: background 0.2s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.semantic.background.tertiary};
  }

  &:focus-visible {
    outline: ${({ theme }) => theme.borderWidth[2]} solid ${({ theme }) => theme.colors.semantic.focus.indicator};
    outline-offset: ${({ theme }) => theme.spacing[1]};
  }
`;
