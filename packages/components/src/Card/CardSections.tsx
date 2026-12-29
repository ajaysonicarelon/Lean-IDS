/**
 * Card sub-components (compound API)
 *
 *   <Card>
 *     <Card.Media>…</Card.Media>
 *     <Card.Header title="…" description="…" actions={…} />
 *     <Card.Body>…</Card.Body>
 *     <Card.Footer align="space-between">…</Card.Footer>
 *   </Card>
 *
 * Card.Title / Card.Description / Card.Actions are available for fully custom headers.
 */

import { forwardRef, MouseEvent, useCallback, useEffect, useId, useState } from 'react';
import styled, { useTheme } from 'styled-components';
import { Typography } from '../Typography';
import type { TypographyVariant } from '../Typography';
import { Icon } from '../Icon';
import { Tooltip } from '../Tooltip';
import { Button } from '../Button';
import { Skeleton } from '../Skeleton';
import { EmptyState } from '../EmptyState';
import { useCardContext } from './CardContext';
import {
  CardActionsProps,
  CardBodyProps,
  CardDescriptionProps,
  CardFooterProps,
  CardHeaderProps,
  CardMediaProps,
  CardSize,
  CardTitleProps,
} from './Card.types';
import {
  Actions,
  Body,
  clampStyle,
  ErrorBlock,
  ErrorText,
  Footer,
  Header,
  HeaderMain,
  InfoButton,
  Leading,
  Media,
  SelectionIndicator,
  TitleBlock,
  TitleRow,
} from './Card.styles';

/** Marks a component as a Card slot so the root can detect the compound API */
type SlotComponent<T> = T & { cardSlot: 'header' | 'body' | 'footer' | 'media' };

const TITLE_VARIANT: Record<CardSize, TypographyVariant> = {
  small: 'body',
  medium: 'headingS',
  large: 'headingM',
};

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

// ============================================================================
// SELECTION INDICATOR
// ============================================================================

export const CardSelectionIndicator = ({ selected, floating }: { selected: boolean; floating?: boolean }) => (
  <SelectionIndicator
    $selected={selected}
    $floating={floating}
    aria-hidden="true"
    data-card-selection-indicator=""
    style={floating ? undefined : { order: 1 }}
  >
    {selected && <Icon name="CheckCircle" size="small" />}
  </SelectionIndicator>
);

// ============================================================================
// TITLE
// ============================================================================

export const CardTitle = forwardRef<HTMLSpanElement, CardTitleProps>(
  ({ children, as = 'h3', lines, className, style, ...restProps }, ref) => {
    const ctx = useCardContext();
    const fallbackId = useId();
    const registerTitle = ctx?.registerTitle;

    useEffect(() => {
      registerTitle?.(true);
      return () => registerTitle?.(false);
    }, [registerTitle]);

    return (
      <Typography
        variant={TITLE_VARIANT[ctx?.size ?? 'medium']}
        weight="semibold"
        as={as}
        className={className}
        style={{ margin: 0, minWidth: 0, ...clampStyle(lines), ...style }}
      >
        <span ref={ref} id={ctx?.titleId ?? fallbackId} {...restProps}>
          {children}
        </span>
      </Typography>
    );
  }
);
CardTitle.displayName = 'Card.Title';

// ============================================================================
// DESCRIPTION
// ============================================================================

export const CardDescription = forwardRef<HTMLSpanElement, CardDescriptionProps>(
  ({ children, lines, className, style, ...restProps }, ref) => {
    const ctx = useCardContext();
    const theme = useTheme();
    const fallbackId = useId();
    const registerDescription = ctx?.registerDescription;

    useEffect(() => {
      registerDescription?.(true);
      return () => registerDescription?.(false);
    }, [registerDescription]);

    return (
      <Typography
        variant={ctx?.size === 'small' ? 'caption' : 'body'}
        as="p"
        color={theme.colors.semantic.text.secondary}
        className={className}
        style={{ margin: 0, ...clampStyle(lines), ...style }}
      >
        <span ref={ref} id={ctx?.descriptionId ?? fallbackId} {...restProps}>
          {children}
        </span>
      </Typography>
    );
  }
);
CardDescription.displayName = 'Card.Description';

// ============================================================================
// ACTIONS
// ============================================================================

export const CardActions = forwardRef<HTMLDivElement, CardActionsProps>(({ children, ...restProps }, ref) => (
  <Actions ref={ref} $placement="end" {...restProps}>
    {children}
  </Actions>
));
CardActions.displayName = 'Card.Actions';

// ============================================================================
// TITLE INFO (icon + tooltip)
// ============================================================================

const TitleInfo = ({
  text,
  label,
  onClick,
}: {
  text: string;
  label: string;
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
}) => {
  const tooltipId = useId();
  const [tip, setTip] = useState({ visible: false, x: 0, y: 0 });

  const show = useCallback((el: HTMLElement) => {
    const rect = el.getBoundingClientRect();
    setTip({ visible: true, x: rect.left, y: rect.bottom + 8 });
  }, []);
  const hide = useCallback(() => setTip((t) => ({ ...t, visible: false })), []);

  return (
    <>
      <InfoButton
        type="button"
        aria-label={label}
        aria-describedby={tooltipId}
        onMouseEnter={(e) => show(e.currentTarget)}
        onMouseLeave={hide}
        onFocus={(e) => show(e.currentTarget)}
        onBlur={hide}
        onKeyDown={(e) => e.key === 'Escape' && hide()}
        onClick={(e) => {
          e.stopPropagation();
          onClick?.(e);
        }}
      >
        <Icon name="Info" size="small" />
      </InfoButton>
      <Tooltip id={tooltipId} visible={tip.visible} heading={text} x={tip.x} y={tip.y} tabIndex={-1} />
    </>
  );
};

// ============================================================================
// HEADER
// ============================================================================

const CardHeaderBase = forwardRef<HTMLDivElement, CardHeaderProps>(
  (
    {
      title,
      description,
      titleLines,
      descriptionLines,
      titleAs,
      leading,
      actions,
      titleInfo,
      titleInfoLabel = 'More information',
      onTitleInfoClick,
      align = 'start',
      actionsPlacement = 'end',
      verticalAlign = 'start',
      divider,
      titleClassName,
      descriptionClassName,
      actionsClassName,
      children,
      ...restProps
    },
    ref
  ) => {
    const ctx = useCardContext();
    const registerHeader = ctx?.registerHeader;

    useEffect(() => {
      registerHeader?.(true);
      return () => registerHeader?.(false);
    }, [registerHeader]);

    const showIndicator = !!ctx?.selectable && ctx.showSelectionIndicator;

    return (
      <Header ref={ref} $verticalAlign={verticalAlign} $divider={divider ?? !!ctx?.headerDivider} {...restProps}>
        <HeaderMain $actionsPlacement={actionsPlacement}>
          {leading && <Leading>{leading}</Leading>}
          <TitleBlock $align={align}>
            {children ?? (
              <>
                {title && (
                  <TitleRow $align={align}>
                    <CardTitle as={titleAs} lines={titleLines} className={titleClassName}>
                      {title}
                    </CardTitle>
                    {titleInfo && <TitleInfo text={titleInfo} label={titleInfoLabel} onClick={onTitleInfoClick} />}
                  </TitleRow>
                )}
                {description && (
                  <CardDescription lines={descriptionLines} className={descriptionClassName}>
                    {description}
                  </CardDescription>
                )}
              </>
            )}
          </TitleBlock>
        </HeaderMain>
        {actions && (
          <Actions $placement={actionsPlacement} className={actionsClassName}>
            {actions}
          </Actions>
        )}
        {showIndicator && <CardSelectionIndicator selected={ctx.selected} />}
      </Header>
    );
  }
);
CardHeaderBase.displayName = 'Card.Header';
export const CardHeader = Object.assign(CardHeaderBase, { cardSlot: 'header' as const }) as SlotComponent<
  typeof CardHeaderBase
>;

// ============================================================================
// BODY (renders loading / error / empty states)
// ============================================================================

const CardBodyBase = forwardRef<HTMLDivElement, CardBodyProps>(({ children, maxHeight, ...restProps }, ref) => {
  const ctx = useCardContext();
  const theme = useTheme();
  const scrollHeight = maxHeight ?? ctx?.bodyMaxHeight;

  const renderContent = () => {
    if (!ctx) return children;
    if (ctx.isLoading && ctx.loadingVariant === 'skeleton') {
      return (
        <>
          <VisuallyHidden role="status">{ctx.loadingLabel}</VisuallyHidden>
          <Skeleton lines={ctx.skeletonLines} />
        </>
      );
    }
    if (ctx.isInvalid) {
      return (
        <ErrorBlock role="alert">
          <ErrorText>
            <Icon name="Error" size="small" color={theme.colors.semantic.text.error} aria-hidden="true" />
            <Typography variant="body" as="p" color={theme.colors.semantic.text.error} style={{ margin: 0 }}>
              {ctx.errorMessage ?? 'Something went wrong'}
            </Typography>
          </ErrorText>
          {ctx.onRetry && (
            <Button variant="secondary" size="small" onClick={ctx.onRetry} disabled={ctx.disabled}>
              {ctx.retryLabel}
            </Button>
          )}
        </ErrorBlock>
      );
    }
    if (ctx.isEmpty) {
      return (
        <EmptyState
          size={ctx.size}
          icon={ctx.emptyIcon}
          title={ctx.emptyTitle}
          description={ctx.emptyMessage ?? 'No content available'}
          action={ctx.emptyAction}
        />
      );
    }
    return children;
  };

  return (
    <Body ref={ref} $maxHeight={scrollHeight} tabIndex={scrollHeight ? 0 : undefined} {...restProps}>
      {renderContent()}
    </Body>
  );
});
CardBodyBase.displayName = 'Card.Body';
export const CardBody = Object.assign(CardBodyBase, { cardSlot: 'body' as const }) as SlotComponent<
  typeof CardBodyBase
>;

// ============================================================================
// FOOTER
// ============================================================================

const CardFooterBase = forwardRef<HTMLDivElement, CardFooterProps>(
  ({ children, align = 'end', divider, ...restProps }, ref) => {
    const ctx = useCardContext();
    return (
      <Footer ref={ref} $align={align} $divider={divider ?? !!ctx?.footerDivider} {...restProps}>
        {children}
      </Footer>
    );
  }
);
CardFooterBase.displayName = 'Card.Footer';
export const CardFooter = Object.assign(CardFooterBase, { cardSlot: 'footer' as const }) as SlotComponent<
  typeof CardFooterBase
>;

// ============================================================================
// MEDIA
// ============================================================================

const CardMediaBase = forwardRef<HTMLDivElement, CardMediaProps>(({ children, aspectRatio, ...restProps }, ref) => {
  const ctx = useCardContext();
  return (
    <Media
      ref={ref}
      $orientation={ctx?.orientation ?? 'vertical'}
      $position={ctx?.mediaPosition ?? 'start'}
      $aspectRatio={aspectRatio ?? ctx?.mediaAspectRatio}
      $interactive={!!ctx?.interactive}
      {...restProps}
    >
      {children}
    </Media>
  );
});
CardMediaBase.displayName = 'Card.Media';
export const CardMedia = Object.assign(CardMediaBase, { cardSlot: 'media' as const }) as SlotComponent<
  typeof CardMediaBase
>;
