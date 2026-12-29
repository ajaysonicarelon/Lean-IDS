/**
 * Panel Component
 *
 * Container with a header (title + tools), a scrollable body, and an optional
 * footer (content + tools). Header and footer tools accept any actions.
 *
 * **Design Tokens:**
 * - Colors: semantic.background.secondary/tertiary, semantic.border.default, semantic.text.primary
 * - Spacing: spacing[1, 3, 5, 7]
 * - Border: borderRadius.md/sm, borderWidth[1, 2]
 */

import React, { Children, forwardRef, useId, useState } from 'react';
import { Icon } from '../Icon';
import { Typography } from '../Typography';
import {
  CloseButton,
  PanelBody,
  PanelContainer,
  PanelFooter,
  PanelFooterContent,
  PanelHeader,
  PanelTitle,
  PanelTitleIcon,
  PanelTools,
} from './Panel.styles';
import { PanelProps } from './Panel.types';

const hasContent = (node: React.ReactNode) => Children.toArray(node).length > 0;

/**
 * Panel - header / body / footer container
 *
 * @example
 * ```tsx
 * <Panel
 *   title="Claim details"
 *   headerTools={<Button size="small" variant="secondary">Edit</Button>}
 *   onClose={handleClose}
 *   footerContent={<Typography variant="caption">Last updated today</Typography>}
 *   footerTools={<Button>Save</Button>}
 * >
 *   Body content
 * </Panel>
 * ```
 */
export const Panel = forwardRef<HTMLElement, PanelProps>(
  (
    {
      as,
      title,
      titleVariant = 'headingS',
      titleWeight = 'semibold',
      titleIcon,
      titleTemplate,
      headerTools,
      closable = true,
      open,
      defaultOpen = true,
      onClose,
      closeLabel = 'Close panel',
      showHeader = true,
      children,
      footerContent,
      footerTools,
      showFooter = true,
      bordered = true,
      showDividers = true,
      className,
      style,
      headerClassName,
      headerStyle,
      bodyClassName,
      bodyStyle,
      footerClassName,
      footerStyle,
      id: providedId,
      ...restProps
    },
    ref
  ) => {
    const generatedId = useId();
    const titleId = `${providedId || generatedId}-title`;
    const [internalOpen, setInternalOpen] = useState(defaultOpen);
    const isOpen = open ?? internalOpen;

    if (!isOpen) return null;

    const handleClose = () => {
      if (open === undefined) setInternalOpen(false);
      onClose?.();
    };

    const hasHeaderTools = hasContent(headerTools) || closable;
    const hasTitle = hasContent(title) || !!titleTemplate;
    const renderHeader = showHeader && (hasTitle || hasHeaderTools);
    const hasFooterContent = hasContent(footerContent);
    const hasFooterTools = hasContent(footerTools);
    const renderFooter = showFooter && (hasFooterContent || hasFooterTools);

    return (
      <PanelContainer
        ref={ref}
        as={as}
        id={providedId}
        $bordered={bordered}
        className={className}
        style={style}
        aria-labelledby={renderHeader && hasTitle ? titleId : undefined}
        {...restProps}
      >
        {renderHeader && (
          <PanelHeader $divider={showDividers} className={headerClassName} style={headerStyle}>
            <PanelTitle id={titleTemplate ? undefined : titleId}>
              {titleTemplate ? (
                typeof titleTemplate === 'function' ? (
                  titleTemplate({ title, titleId, close: handleClose })
                ) : (
                  titleTemplate
                )
              ) : (
                <>
                  {titleIcon && <PanelTitleIcon aria-hidden="true">{titleIcon}</PanelTitleIcon>}
                  {typeof title === 'string' ? (
                    <Typography variant={titleVariant} weight={titleWeight} as="h2">
                      {title}
                    </Typography>
                  ) : (
                    title
                  )}
                </>
              )}
            </PanelTitle>
            {hasHeaderTools && (
              <PanelTools>
                {headerTools}
                {closable && (
                  <CloseButton type="button" onClick={handleClose} aria-label={closeLabel}>
                    <Icon name="Close" size="medium" />
                  </CloseButton>
                )}
              </PanelTools>
            )}
          </PanelHeader>
        )}

        <PanelBody className={bodyClassName} style={bodyStyle}>
          {children}
        </PanelBody>

        {renderFooter && (
          <PanelFooter $divider={showDividers} className={footerClassName} style={footerStyle}>
            <PanelFooterContent>{footerContent}</PanelFooterContent>
            {hasFooterTools && <PanelTools>{footerTools}</PanelTools>}
          </PanelFooter>
        )}
      </PanelContainer>
    );
  }
);

Panel.displayName = 'Panel';
