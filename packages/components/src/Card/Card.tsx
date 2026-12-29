/**
 * Card Component
 *
 * General-purpose content container with optional header, body, footer and media.
 *
 * Two authoring styles (can be mixed):
 * - Props API:    <Card title="…" description="…" actions={…} footer={…}>Body</Card>
 * - Compound API: <Card><Card.Header …/><Card.Body>…</Card.Body><Card.Footer>…</Card.Footer></Card>
 *
 * Meets Component Maturity Checklist:
 * - Explicit TypeScript interface, forwardRef, polymorphic 'as', slots / render props, ...restProps
 * - Token-only styling, fluid width props, Typography for all text, logical (RTL-safe) properties
 * - className / style + per-section className overrides
 * - States: default, hover, focus-visible, active, disabled, selected, loading, empty, error
 * - Accessible interactive pattern: a native <button>/<a> overlay (no nested interactive roles),
 *   aria-pressed for selectable cards, aria-busy while loading, role="alert" for errors
 */

import {
  Children,
  forwardRef,
  isValidElement,
  MouseEvent,
  ReactNode,
  useCallback,
  useEffect,
  useId,
  useMemo,
  useState,
} from 'react';
import { Spinner } from '../Spinner';
import { CardContext, CardContextValue, useCardContext } from './CardContext';
import { CardProps, CardRenderContext } from './Card.types';
import { CardRoot, Content, LoadingOverlay, Overlay } from './Card.styles';
import {
  CardActions,
  CardBody,
  CardDescription,
  CardFooter,
  CardHeader,
  CardMedia,
  CardSelectionIndicator,
  CardTitle,
} from './CardSections';

const getSlot = (node: ReactNode): string | undefined =>
  isValidElement(node) ? (node.type as { cardSlot?: string })?.cardSlot : undefined;

const isDev = typeof process !== 'undefined' && process.env?.NODE_ENV !== 'production';

const CardBase = forwardRef<HTMLElement, CardProps>(
  (
    {
      // Content & slots
      children,
      title,
      description,
      titleLines,
      descriptionLines,
      titleAs,
      leading,
      actions,
      titleInfo,
      titleInfoLabel,
      onTitleInfoClick,
      headerAlign = 'start',
      actionsPlacement = 'end',
      headerVerticalAlign = 'start',
      footer,
      footerAlign = 'end',
      media,
      customHeader,
      customFooter,

      // Polymorphism
      as,

      // Appearance
      variant = 'outlined',
      size = 'medium',
      padding,
      orientation = 'vertical',
      mediaPosition = 'start',
      mediaWidth = '40%',
      mediaAspectRatio,
      dividers = false,
      headerDivider,
      footerDivider,
      nested,

      // Layout
      width,
      maxWidth,
      minWidth,
      height,
      fullHeight = false,
      bodyMaxHeight,

      // Clickable
      onClick,
      href,
      target,
      rel,
      linkComponent,
      actionLabel,

      // Selectable
      selectable = false,
      selected: selectedProp,
      defaultSelected = false,
      onSelectedChange,
      showSelectionIndicator = true,

      // States
      disabled = false,
      isLoading = false,
      loadingVariant = 'skeleton',
      skeletonLines = 3,
      loadingLabel = 'Loading',
      isEmpty = false,
      emptyTitle,
      emptyMessage,
      emptyIcon,
      emptyAction,
      isInvalid = false,
      errorMessage,
      onRetry,
      retryLabel = 'Retry',

      // Overrides
      className,
      style,
      headerClassName,
      bodyClassName,
      footerClassName,
      mediaClassName,
      contentClassName,
      titleClassName,
      descriptionClassName,
      actionsClassName,

      ...restProps
    },
    ref
  ) => {
    const parentCard = useCardContext();
    const isNested = nested ?? !!parentCard;
    const titleId = useId();
    const descriptionId = useId();

    // Sub-components register themselves so ARIA relationships work in compound mode too
    const [registeredTitle, setRegisteredTitle] = useState(false);
    const [registeredDescription, setRegisteredDescription] = useState(false);
    const [registeredHeader, setRegisteredHeader] = useState(false);
    const hasTitle = !!title || registeredTitle;
    const hasDescription = !!description || registeredDescription;

    // Selection (controlled + uncontrolled)
    const [internalSelected, setInternalSelected] = useState(defaultSelected);
    const isSelected = selectable && (selectedProp ?? internalSelected);

    const isLink = !!href && !selectable;
    const interactive = selectable || isLink || !!onClick;

    const handleOverlayClick = useCallback(
      (event: MouseEvent<HTMLElement>) => {
        if (disabled) {
          event.preventDefault();
          return;
        }
        if (selectable) {
          const next = !isSelected;
          if (selectedProp === undefined) setInternalSelected(next);
          onSelectedChange?.(next, event);
        }
        onClick?.(event);
      },
      [disabled, selectable, isSelected, selectedProp, onSelectedChange, onClick]
    );

    useEffect(() => {
      if (!isDev) return;
      if (interactive && !hasTitle && !actionLabel) {
        console.warn(
          'Card: clickable/selectable cards need an accessible name. Provide a `title` or `actionLabel`.'
        );
      }
      if (href && selectable) {
        console.warn('Card: `href` is ignored when `selectable` is true. Use onSelectedChange instead.');
      }
    }, [interactive, hasTitle, actionLabel, href, selectable]);

    const contextValue = useMemo<CardContextValue>(
      () => ({
        titleId,
        descriptionId,
        size,
        orientation,
        mediaPosition,
        mediaAspectRatio,
        interactive,
        loadingLabel,
        headerDivider: headerDivider ?? dividers,
        footerDivider: footerDivider ?? dividers,
        bodyMaxHeight,
        selectable,
        selected: isSelected,
        showSelectionIndicator,
        disabled,
        isLoading,
        loadingVariant,
        skeletonLines,
        isEmpty,
        emptyTitle,
        emptyMessage,
        emptyIcon,
        emptyAction,
        isInvalid,
        errorMessage,
        onRetry,
        retryLabel,
        registerTitle: setRegisteredTitle,
        registerDescription: setRegisteredDescription,
        registerHeader: setRegisteredHeader,
      }),
      [
        titleId, descriptionId, size, orientation, mediaPosition, mediaAspectRatio, interactive,
        loadingLabel, headerDivider, footerDivider, dividers, bodyMaxHeight, selectable, isSelected,
        showSelectionIndicator, disabled, isLoading, loadingVariant, skeletonLines, isEmpty,
        emptyTitle, emptyMessage, emptyIcon, emptyAction, isInvalid, errorMessage, onRetry, retryLabel,
      ]
    );

    const renderCtx: CardRenderContext = { titleId, descriptionId, selected: isSelected, disabled, isLoading };

    // ------------------------------------------------------------------------
    // Children partition: compound slots vs. plain body content
    // ------------------------------------------------------------------------
    const childArray = Children.toArray(children);
    const isCompound = childArray.some((child) => !!getSlot(child));
    const mediaChildren = isCompound ? childArray.filter((child) => getSlot(child) === 'media') : [];
    const contentChildren = isCompound ? childArray.filter((child) => getSlot(child) !== 'media') : null;

    const hasPropsHeader = !!(title || description || actions || leading || titleInfo);

    const renderHeader = () => {
      if (customHeader) return typeof customHeader === 'function' ? customHeader(renderCtx) : customHeader;
      if (!hasPropsHeader) return null;
      return (
        <CardHeader
          title={title}
          description={description}
          titleLines={titleLines}
          descriptionLines={descriptionLines}
          titleAs={titleAs}
          leading={leading}
          actions={actions}
          titleInfo={titleInfo}
          titleInfoLabel={titleInfoLabel}
          onTitleInfoClick={onTitleInfoClick}
          align={headerAlign}
          actionsPlacement={actionsPlacement}
          verticalAlign={headerVerticalAlign}
          className={headerClassName}
          titleClassName={titleClassName}
          descriptionClassName={descriptionClassName}
          actionsClassName={actionsClassName}
        />
      );
    };

    const renderFooter = () => {
      if (customFooter) return typeof customFooter === 'function' ? customFooter(renderCtx) : customFooter;
      if (!footer) return null;
      return (
        <CardFooter align={footerAlign} className={footerClassName}>
          {footer}
        </CardFooter>
      );
    };

    const hasStateContent = isLoading && loadingVariant === 'skeleton' ? true : isInvalid || isEmpty;
    const renderBody = () => {
      if (isCompound) return contentChildren;
      if (childArray.length === 0 && !hasStateContent) return null;
      return <CardBody className={bodyClassName}>{children}</CardBody>;
    };

    const renderMedia = () => {
      if (media) {
        return <CardMedia className={mediaClassName}>{media}</CardMedia>;
      }
      return mediaChildren.length ? mediaChildren : null;
    };

    // ------------------------------------------------------------------------
    // Interactive overlay
    // ------------------------------------------------------------------------
    const renderOverlay = () => {
      if (!interactive) return null;
      const linkProps = isLink
        ? {
            as: linkComponent || 'a',
            href: disabled ? undefined : href,
            target,
            rel: rel ?? (target === '_blank' ? 'noopener noreferrer' : undefined),
            'aria-disabled': disabled || undefined,
            tabIndex: disabled ? -1 : undefined,
          }
        : { type: 'button' as const, disabled };

      return (
        <Overlay
          {...linkProps}
          data-card-overlay=""
          aria-pressed={selectable ? isSelected : undefined}
          aria-label={actionLabel}
          aria-labelledby={!actionLabel && hasTitle ? titleId : undefined}
          aria-describedby={hasDescription ? descriptionId : undefined}
          onClick={handleOverlayClick}
        />
      );
    };

    const showFloatingIndicator =
      selectable && showSelectionIndicator && !registeredHeader && (!!customHeader || !hasPropsHeader);
    const defaultRole = !as && (hasTitle || restProps['aria-label']) ? 'group' : undefined;

    return (
      <CardContext.Provider value={contextValue}>
        <CardRoot
          as={as}
          ref={ref as never}
          role={defaultRole}
          aria-labelledby={defaultRole && hasTitle && !restProps['aria-label'] ? titleId : undefined}
          aria-disabled={disabled || undefined}
          aria-busy={isLoading || undefined}
          data-variant={variant}
          data-selected={selectable ? isSelected : undefined}
          $variant={variant}
          $nested={isNested}
          $interactive={interactive}
          $selected={isSelected}
          $disabled={disabled}
          $invalid={isInvalid}
          $orientation={orientation}
          $fullHeight={fullHeight}
          $width={width}
          $maxWidth={maxWidth}
          $minWidth={minWidth}
          $height={height}
          $mediaWidth={mediaWidth}
          className={className}
          style={style}
          {...restProps}
        >
          {renderOverlay()}
          {renderMedia()}
          <Content
            $padding={padding ?? size}
            $size={size}
            $interactive={interactive}
            $orientation={orientation}
            $reserveIndicator={showFloatingIndicator}
            className={contentClassName}
          >
            {renderHeader()}
            {renderBody()}
            {renderFooter()}
          </Content>
          {showFloatingIndicator && (
            <CardSelectionIndicator selected={isSelected} floating />
          )}
          {isLoading && loadingVariant === 'overlay' && (
            <LoadingOverlay>
              <Spinner size="large" label={loadingLabel} />
            </LoadingOverlay>
          )}
        </CardRoot>
      </CardContext.Provider>
    );
  }
);

CardBase.displayName = 'Card';

/**
 * Card with compound sub-components attached:
 * Card.Header, Card.Title, Card.Description, Card.Actions, Card.Body, Card.Footer, Card.Media
 */
export const Card = Object.assign(CardBase, {
  Header: CardHeader,
  Title: CardTitle,
  Description: CardDescription,
  Actions: CardActions,
  Body: CardBody,
  Footer: CardFooter,
  Media: CardMedia,
});
