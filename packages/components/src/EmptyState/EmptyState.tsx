/**
 * EmptyState Component
 *
 * Shared "nothing to show" primitive used by Modal, Card and other containers.
 * Uses Typography for all text and design tokens for spacing and color.
 */

import { forwardRef } from 'react';
import styled, { useTheme } from 'styled-components';
import { Typography } from '../Typography';
import { EmptyStateProps, EmptyStateSize } from './EmptyState.types';

const Root = styled.div<{ $size: EmptyStateSize }>`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  gap: ${({ theme }) => theme.spacing[3]};
  padding: ${({ theme, $size }) =>
    ({
      small: `${theme.spacing[5]} ${theme.spacing[3]}`,
      medium: `${theme.spacing[8]} ${theme.spacing[4]}`,
      large: `${theme.spacing[12]} ${theme.spacing[7]}`,
    })[$size]};
  color: ${({ theme }) => theme.colors.semantic.text.secondary};
`;

const IconSlot = styled.div`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: ${({ theme }) => theme.spacing[7]};
  min-height: ${({ theme }) => theme.spacing[7]};
  color: ${({ theme }) => theme.colors.semantic.text.secondary};
`;

const ActionSlot = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing[3]};
  margin-top: ${({ theme }) => theme.spacing[1]};
`;

export const EmptyState = forwardRef<HTMLDivElement, EmptyStateProps>(
  ({ icon, title, description, action, size = 'medium', as, className, style, ...restProps }, ref) => {
    const theme = useTheme();
    return (
      <Root as={as} ref={ref} $size={size} className={className} style={style} {...restProps}>
        {icon && <IconSlot aria-hidden="true">{icon}</IconSlot>}
        {title && (
          <Typography
            variant={size === 'large' ? 'headingS' : 'body'}
            weight="semibold"
            as="p"
            color={theme.colors.semantic.text.primary}
            style={{ margin: 0 }}
          >
            {title}
          </Typography>
        )}
        {description && (
          <Typography
            variant={size === 'small' ? 'caption' : 'body'}
            as="p"
            color={theme.colors.semantic.text.secondary}
            style={{ margin: 0 }}
          >
            {description}
          </Typography>
        )}
        {action && <ActionSlot>{action}</ActionSlot>}
      </Root>
    );
  }
);

EmptyState.displayName = 'EmptyState';
