/**
 * IsometricCylinderChart Component
 *
 * Enterprise-grade isometric cylinder chart following the Component Maturity Checklist.
 * Each value is drawn as a 3D cylinder standing on a ring; cylinders alternate between a low
 * and a raised baseline (zig-zag) and their rings are joined by connector lines.
 *
 * Features:
 * - ✅ forwardRef + polymorphic 'as' prop
 * - ✅ All 8 states (default, hover, focus, active, disabled, loading, empty, error)
 * - ✅ Full accessibility (ARIA, keyboard navigation with Tab / Arrow keys / Enter / Space)
 * - ✅ Typography component for all HTML text
 * - ✅ Design tokens for default colours, font and sizes
 * - ✅ Responsive: redraws to fit its container (ResizeObserver)
 * - ✅ Customization slots + event callbacks
 *
 * @example
 * ```tsx
 * <IsometricCylinderChart
 *   title="Loads by Status"
 *   data={[
 *     { label: 'Received', value: 120 },
 *     { label: 'In Progress', value: 80 },
 *     { label: 'Completed', value: 200 },
 *   ]}
 *   onItemClick={(item, index) => setSelected(index)}
 *   selectedIndex={selected}
 * />
 * ```
 */

import React, { forwardRef, useEffect, useId, useMemo, useRef, useState } from 'react';
import { useTheme } from 'styled-components';
import { Icon } from '../Icon';
import { Tooltip } from '../Tooltip';
import { Typography } from '../Typography';
import * as S from './IsometricCylinderChart.styles';
import {
  IsometricCylinderChartData,
  IsometricCylinderChartProps,
} from './IsometricCylinderChart.types';

// ============================================================================
// CONSTANTS (proportions taken from the design)
// ============================================================================

const MAX_RADIUS = 52; // px cap for the cylinder radius
const RADIUS_OF_SLOT = 0.36; // cylinder radius as a share of each item's horizontal slot
const CAP_RATIO = 0.4; // top/bottom ellipse height vs. radius
const RING_RX_RATIO = 1.3; // base ring width vs. cylinder radius
const RING_RY_RATIO = 1.3; // base ring height vs. cap height
const ZIGZAG_RATIO = 0.18; // vertical step between alternating cylinders vs. chart height
const MAX_ZIGZAG = 60;
const MIN_BODY_RATIO = 1.1; // shortest cylinder body vs. radius, so small values stay visible
const LABEL_BELOW_SPACE = 40;
const LINE_HEIGHT_RATIO = 1.15;

// ============================================================================
// HELPERS
// ============================================================================

/** Lighten (+) or darken (-) a hex colour by a percentage; non-hex colours are returned as-is */
const shade = (color: string, percent: number): string => {
  let hex = color.replace('#', '');
  if (/^[0-9a-f]{3}$/i.test(hex)) hex = hex.split('').map((c) => c + c).join('');
  if (!/^[0-9a-f]{6}$/i.test(hex)) return color;
  const num = parseInt(hex, 16);
  const amt = Math.round(2.55 * percent);
  const clamp = (v: number) => Math.max(0, Math.min(255, v));
  const r = clamp((num >> 16) + amt);
  const g = clamp(((num >> 8) & 0xff) + amt);
  const b = clamp((num & 0xff) + amt);
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
};

/** Distance from an ellipse centre to its edge along the unit direction (ux, uy) */
const ellipseReach = (rx: number, ry: number, ux: number, uy: number) =>
  1 / Math.sqrt((ux / rx) ** 2 + (uy / ry) ** 2);

/** Value font size: ~0.5 × radius while long numbers still fit inside the cap */
const valueFontSize = (radius: number, text: string, minSize: number) => {
  const chars = Math.max(1, text.length);
  return Math.max(minSize, Math.min(radius * 0.5, (radius * 1.6) / (chars * 0.62)));
};

const toPx = (value: string | number) => parseFloat(String(value)) || 0;

const defaultFormatter = (value: number) => String(value);

// ============================================================================
// LAYOUT
// ============================================================================

interface Geometry {
  radius: number;
  ry: number;
  ringRx: number;
  ringRy: number;
}

interface LaidOutItem extends IsometricCylinderChartData {
  index: number;
  color: string;
  x: number;
  top: number;
  bottom: number;
}

const computeLayout = (
  data: IsometricCylinderChartData[],
  size: { width: number; height: number },
  labelsBelow: boolean,
  resolveColor: (item: IsometricCylinderChartData, index: number) => string
): { geometry: Geometry; items: LaidOutItem[] } => {
  const { width, height } = size;
  const spacing = width / data.length;
  const radius = Math.min(MAX_RADIUS, spacing * RADIUS_OF_SLOT);
  const ry = radius * CAP_RATIO;
  const ringRx = radius * RING_RX_RATIO;
  const ringRy = ry * RING_RY_RATIO;
  const zigzag = Math.min(MAX_ZIGZAG, height * ZIGZAG_RATIO);
  const baselineY = height - ringRy - 4 - (labelsBelow ? LABEL_BELOW_SPACE : 0);
  const maxHeight = Math.max(0, baselineY - zigzag - ry - 10);
  const minHeight = radius * MIN_BODY_RATIO;
  const maxValue = Math.max(1, ...data.map((d) => Number(d.value) || 0));

  const items = data.map((item, index) => {
    const x = spacing * (index + 0.5);
    const bottom = baselineY - (index % 2 === 0 ? 0 : zigzag);
    const bodyHeight = Math.max(minHeight, ((Number(item.value) || 0) / maxValue) * maxHeight);
    return { ...item, index, color: resolveColor(item, index), x, bottom, top: bottom - bodyHeight };
  });

  return { geometry: { radius, ry, ringRx, ringRy }, items };
};

// ============================================================================
// COMPONENT
// ============================================================================

export const IsometricCylinderChart = forwardRef<HTMLDivElement, IsometricCylinderChartProps>(
  (
    {
      // Core props
      title,
      data,

      // Display options
      colors,
      ringColor,
      ringWidth = 2,
      labelPosition = 'inside',
      labelColor,
      selectedIndex = null,
      dimColor,
      shaded = true,
      valueFormatter = defaultFormatter,
      height = '18.75rem', // 300px
      width,
      maxWidth,
      minWidth,

      // Info icon
      showInfoIcon = false,
      onInfoClick,
      infoTooltipContent,

      // States
      isLoading = false,
      loadingMessage = 'Loading chart data...',
      isEmpty = false,
      emptyMessage = 'No data available',
      isInvalid = false,
      errorMessage = 'Failed to load chart data',
      disabled = false,

      // Event callbacks
      onLoad,
      onError,
      onItemClick,
      onItemHover,

      // Customization slots
      customHeader,
      customTooltip,
      customEmptyState,
      customLoadingState,
      customErrorState,

      // Polymorphism & styling
      as,
      className,
      style,
      headerClassName,
      chartClassName,

      // Rest props
      ...restProps
    },
    ref
  ) => {
    const theme = useTheme();
    const uid = useId().replace(/:/g, '');
    const { palette, semantic } = theme.colors;

    // ==========================================================================
    // THEME-DERIVED DEFAULTS
    // ==========================================================================

    const defaultColors = useMemo(
      () => [
        palette.primary[300],
        palette.primary[400],
        palette.primary[200],
        palette.secondary.pantone[400],
        palette.secondary.terracotta[500],
        palette.secondary.turquoise[400],
      ],
      [palette]
    );
    const resolvedRingColor = ringColor ?? palette.primary[200];
    const resolvedLabelColor = labelColor ?? semantic.text.primary;
    const resolvedDimColor = dimColor ?? palette.neutral[400];
    const valueTextColor = semantic.text.inverse;
    const fontFamily = theme.fonts.primary;
    const labelFontSize = toPx(theme.fontSizes[labelPosition === 'below' ? 12 : 10]);
    const minValueFontSize = toPx(theme.fontSizes[10]);

    // ==========================================================================
    // STATE & REFS
    // ==========================================================================

    const areaRef = useRef<HTMLDivElement>(null);
    const cylinderRefs = useRef<(SVGGElement | null)[]>([]);
    const [size, setSize] = useState({ width: 0, height: 0 });
    const [hover, setHover] = useState<{ index: number; x: number; y: number } | null>(null);
    const [infoTooltip, setInfoTooltip] = useState({ visible: false, x: 0, y: 0 });

    const showChart = !isLoading && !isInvalid && !isEmpty && data.length > 0;
    const interactive = !!onItemClick && !disabled;

    // ==========================================================================
    // EFFECTS
    // ==========================================================================

    // Measure the drawing area so the SVG can be laid out in real pixels
    useEffect(() => {
      const area = areaRef.current;
      if (!area) return undefined;
      const measure = () => setSize({ width: area.clientWidth, height: area.clientHeight });
      measure();
      if (typeof ResizeObserver === 'undefined') return undefined;
      const observer = new ResizeObserver(measure);
      observer.observe(area);
      return () => observer.disconnect();
    }, [showChart]);

    useEffect(() => {
      if (showChart && onLoad) onLoad();
    }, [showChart, onLoad]);

    useEffect(() => {
      if (isInvalid && onError) onError(new Error(errorMessage || 'Chart error'));
    }, [isInvalid, errorMessage, onError]);

    // Hide the hover tooltip when the chart becomes disabled
    useEffect(() => {
      if (disabled) setHover(null);
    }, [disabled]);

    // Close info tooltip when clicking outside
    useEffect(() => {
      if (!infoTooltip.visible) return undefined;
      const handleClickOutside = () => setInfoTooltip({ visible: false, x: 0, y: 0 });
      document.addEventListener('click', handleClickOutside);
      return () => document.removeEventListener('click', handleClickOutside);
    }, [infoTooltip.visible]);

    // ==========================================================================
    // COMPUTED VALUES
    // ==========================================================================

    const layout = useMemo(() => {
      if (!showChart || !size.width || !size.height) return null;
      const paletteColors = colors?.length ? colors : defaultColors;
      const hasSelection = selectedIndex !== null && selectedIndex !== undefined;
      return computeLayout(data, size, labelPosition === 'below', (item, index) =>
        hasSelection && selectedIndex !== index
          ? resolvedDimColor
          : item.color ?? paletteColors[index % paletteColors.length]
      );
    }, [showChart, size, colors, defaultColors, selectedIndex, data, labelPosition, resolvedDimColor]);

    // ==========================================================================
    // HANDLERS
    // ==========================================================================

    const showTooltipAt = (index: number, x: number, y: number) => {
      if (disabled) return;
      setHover({ index, x, y });
      onItemHover?.(data[index], index);
    };

    const handleMouseMove = (event: React.MouseEvent, index: number) => {
      if (disabled) return;
      if (hover?.index !== index) onItemHover?.(data[index], index);
      setHover({ index, x: event.clientX + 15, y: event.clientY - 40 });
    };

    const handleFocus = (event: React.FocusEvent<SVGGElement>, index: number) => {
      const rect = event.currentTarget.getBoundingClientRect();
      showTooltipAt(index, rect.right + 8, rect.top);
    };

    const handleClick = (index: number) => {
      if (!interactive) return;
      onItemClick?.(data[index], index);
    };

    const handleKeyDown = (event: React.KeyboardEvent<SVGGElement>, index: number) => {
      if (disabled) return;
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        handleClick(index);
      } else if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
        event.preventDefault();
        const next = (index + (event.key === 'ArrowRight' ? 1 : -1) + data.length) % data.length;
        cylinderRefs.current[next]?.focus();
      } else if (event.key === 'Escape') {
        setHover(null);
      }
    };

    const handleInfoIconClick = (event: React.MouseEvent<HTMLButtonElement>) => {
      event.stopPropagation();
      onInfoClick?.();
      if (infoTooltipContent) {
        const rect = event.currentTarget.getBoundingClientRect();
        setInfoTooltip((prev) => ({ visible: !prev.visible, x: rect.left, y: rect.bottom + 10 }));
      }
    };

    // ==========================================================================
    // RENDER HELPERS
    // ==========================================================================

    const renderHeader = () => {
      if (customHeader) return customHeader(title);
      if (!title && !showInfoIcon) return null;

      return (
        <S.ChartHeader className={headerClassName}>
          {title && (
            <Typography variant="headingM" weight="semibold" as="h3">
              {title}
            </Typography>
          )}
          {showInfoIcon && (
            <S.InfoIconButton
              onClick={handleInfoIconClick}
              aria-label="More information"
              disabled={disabled}
              type="button"
            >
              <Icon name="Info" size="small" />
            </S.InfoIconButton>
          )}
        </S.ChartHeader>
      );
    };

    // Connectors run between ring edges (rings are transparent, so lines must not cross the inside)
    const renderConnectors = (items: LaidOutItem[], { ringRx, ringRy }: Geometry) =>
      items.slice(0, -1).map((a, i) => {
        const b = items[i + 1];
        const dx = b.x - a.x;
        const dy = b.bottom - a.bottom;
        const length = Math.hypot(dx, dy);
        if (!length) return null;
        const ux = dx / length;
        const uy = dy / length;
        const reach = ellipseReach(ringRx, ringRy, ux, uy);
        if (length <= reach * 2) return null;
        return (
          <line
            key={`connector-${a.index}`}
            x1={a.x + ux * reach}
            y1={a.bottom + uy * reach}
            x2={b.x - ux * reach}
            y2={b.bottom - uy * reach}
            stroke={resolvedRingColor}
            strokeWidth={ringWidth}
          />
        );
      });

    const renderLabel = (item: LaidOutItem, { ry, ringRy }: Geometry) => {
      const words = String(item.label ?? '').split(/\s+/).filter(Boolean);
      const lineHeight = labelFontSize * LINE_HEIGHT_RATIO;
      const labelsBelow = labelPosition === 'below';
      const labelCenter = item.top + ry + (item.bottom - item.top - ry) / 2 + 4;

      return (
        <text
          x={item.x}
          textAnchor="middle"
          fill={labelsBelow ? resolvedLabelColor : valueTextColor}
          fontFamily={fontFamily}
          fontSize={labelFontSize}
          fontWeight={theme.fontWeights.medium}
          aria-hidden="true"
        >
          {words.map((word, i) => (
            <tspan
              key={i}
              x={item.x}
              y={
                labelsBelow
                  ? item.bottom + ringRy + 14 + i * lineHeight
                  : labelCenter + (i - (words.length - 1) / 2) * lineHeight
              }
              dominantBaseline="middle"
            >
              {word}
            </tspan>
          ))}
        </text>
      );
    };

    const renderCylinder = (item: LaidOutItem, geometry: Geometry) => {
      const { radius, ry, ringRx, ringRy } = geometry;
      const { x, top, bottom, color, index } = item;
      const gradientId = `cyl-${uid}-${index}`;
      const formattedValue = valueFormatter(Number(item.value) || 0);
      const isSelected = selectedIndex === index;

      return (
        <S.Cylinder
          key={index}
          ref={(node: SVGGElement | null) => {
            cylinderRefs.current[index] = node;
          }}
          $interactive={interactive}
          role={interactive ? 'button' : 'img'}
          tabIndex={disabled ? -1 : 0}
          aria-label={`${item.label}: ${formattedValue}`}
          aria-pressed={interactive && selectedIndex !== null ? isSelected : undefined}
          aria-disabled={disabled || undefined}
          onMouseMove={(e: React.MouseEvent) => handleMouseMove(e, index)}
          onMouseLeave={() => setHover(null)}
          onFocus={(e: React.FocusEvent<SVGGElement>) => handleFocus(e, index)}
          onBlur={() => setHover(null)}
          onClick={() => handleClick(index)}
          onKeyDown={(e: React.KeyboardEvent<SVGGElement>) => handleKeyDown(e, index)}
        >
          {shaded && (
            <defs>
              <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor={shade(color, -8)} />
                <stop offset="45%" stopColor={color} />
                <stop offset="100%" stopColor={shade(color, 6)} />
              </linearGradient>
            </defs>
          )}
          {/* Base ring (outline only, transparent inside) */}
          <ellipse
            cx={x}
            cy={bottom}
            rx={ringRx}
            ry={ringRy}
            fill="none"
            stroke={resolvedRingColor}
            strokeWidth={ringWidth}
          />
          {/* Body with a rounded bottom, then the lighter top cap */}
          <path
            d={`M ${x - radius} ${top} L ${x - radius} ${bottom} A ${radius} ${ry} 0 0 0 ${x + radius} ${bottom} L ${x + radius} ${top} Z`}
            fill={shaded ? `url(#${gradientId})` : color}
          />
          <ellipse cx={x} cy={top} rx={radius} ry={ry} fill={shade(color, 14)} />
          {/* Value centred in the top cap */}
          <text
            x={x}
            y={top}
            textAnchor="middle"
            dominantBaseline="central"
            fill={valueTextColor}
            fontFamily={fontFamily}
            fontSize={valueFontSize(radius, formattedValue, minValueFontSize)}
            fontWeight={theme.fontWeights.bold}
            aria-hidden="true"
          >
            {formattedValue}
          </text>
          {renderLabel(item, geometry)}
        </S.Cylinder>
      );
    };

    const renderTooltip = () => {
      if (!hover || disabled || !data[hover.index]) return null;
      const item = data[hover.index];
      return (
        <Tooltip
          visible
          heading={item.label}
          description={`Value: ${valueFormatter(Number(item.value) || 0)}`}
          customDescription={customTooltip ? customTooltip(item, hover.index) : undefined}
          x={hover.x}
          y={hover.y}
          variant="default"
        />
      );
    };

    const renderState = () => {
      if (isLoading) {
        return customLoadingState ? (
          customLoadingState()
        ) : (
          <S.StateContainer $height={height} role="status" aria-live="polite">
            <Typography variant="body" weight="medium" align="center">
              {loadingMessage}
            </Typography>
          </S.StateContainer>
        );
      }
      if (isInvalid) {
        return customErrorState ? (
          customErrorState(errorMessage)
        ) : (
          <S.StateContainer $height={height} $isError role="alert">
            <Icon name="Error" size="medium" />
            <Typography variant="body" weight="medium" align="center">
              {errorMessage}
            </Typography>
          </S.StateContainer>
        );
      }
      return customEmptyState ? (
        customEmptyState()
      ) : (
        <S.StateContainer $height={height}>
          <Icon name="BarChart" size="medium" />
          <Typography variant="body" weight="medium" align="center">
            {emptyMessage}
          </Typography>
        </S.StateContainer>
      );
    };

    // ==========================================================================
    // MAIN RENDER
    // ==========================================================================

    const Container = as || 'div';

    return (
      <>
        <S.ChartContainer
          as={Container}
          ref={ref}
          className={className}
          style={style}
          $width={width}
          $maxWidth={maxWidth}
          $minWidth={minWidth}
          $disabled={disabled}
          role="figure"
          aria-label={typeof title === 'string' ? title : 'Isometric cylinder chart'}
          aria-busy={isLoading || undefined}
          {...restProps}
        >
          {renderHeader()}

          {showChart ? (
            <S.ChartArea
              ref={areaRef}
              className={chartClassName}
              $height={height}
              $disabled={disabled}
            >
              <S.ChartSvg role="group" aria-label={`${data.length} items`}>
                {layout && (
                  <>
                    {renderConnectors(layout.items, layout.geometry)}
                    {layout.items.map((item) => renderCylinder(item, layout.geometry))}
                  </>
                )}
              </S.ChartSvg>
            </S.ChartArea>
          ) : (
            renderState()
          )}
        </S.ChartContainer>

        {infoTooltipContent && (
          <Tooltip
            visible={infoTooltip.visible}
            heading={infoTooltipContent}
            x={infoTooltip.x}
            y={infoTooltip.y}
            variant="pointer"
            pointerPosition="top"
          />
        )}

        {renderTooltip()}
      </>
    );
  }
);

IsometricCylinderChart.displayName = 'IsometricCylinderChart';
