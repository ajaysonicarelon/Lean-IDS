/**
 * IsometricCylinderChart Component Stories
 *
 * Storybook documentation following the Component Maturity Checklist:
 * - Stories for all 8 states (default, hover, focus, active, disabled, loading, empty, error)
 * - Variants (label position, flat / shaded, custom colours, selection)
 * - Customization slots, forwardRef, polymorphism and card integration
 */

import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { useRef, useState } from 'react';
import { DataVisualizationCard } from '../DataVisualizationCard';
import { Typography } from '../Typography';
import { IsometricCylinderChart } from './IsometricCylinderChart';
import type { IsometricCylinderChartData } from './IsometricCylinderChart.types';

const meta: Meta<typeof IsometricCylinderChart> = {
  title: 'Data Visualization/IsometricCylinderChart',
  component: IsometricCylinderChart,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: `
Isometric (3D) cylinder chart. Each value is a cylinder standing on a ring; cylinders alternate between a
low and a raised baseline and their rings are joined by connector lines. The chart redraws to fit its container.

## Features
- ✅ **forwardRef** and polymorphic **as** prop
- ✅ **All 8 states** - default, hover, focus, active, disabled, loading, empty, error
- ✅ **Keyboard support** - Tab / Arrow Left / Arrow Right to move, Enter / Space to select, Escape hides the tooltip
- ✅ **Selection** - \`selectedIndex\` dims every other cylinder
- ✅ **Theme-aware defaults** - colours, ring, label and font come from Lean IDS tokens
- ✅ **Slots** - custom header, tooltip, loading / empty / error states

## Usage
\`\`\`tsx
import { IsometricCylinderChart } from '@ajaysoni7832/lean-ids-components';

const [selected, setSelected] = useState<number | null>(null);

<IsometricCylinderChart
  title="Loads by Status"
  data={[
    { label: 'Received', value: 120 },
    { label: 'In Progress', value: 80 },
    { label: 'Completed', value: 200 },
  ]}
  selectedIndex={selected}
  onItemClick={(_, index) => setSelected(selected === index ? null : index)}
/>
\`\`\`
        `,
      },
    },
  },
  tags: ['autodocs'],
  args: {
    onLoad: fn(),
    onError: fn(),
    onItemHover: fn(),
    onInfoClick: fn(),
  },
  argTypes: {
    labelPosition: {
      control: 'radio',
      options: ['inside', 'below'],
      description: 'Label centred on the body or under the ring',
    },
    selectedIndex: { control: 'number', description: 'Selected cylinder (others are dimmed)' },
    shaded: { control: 'boolean', description: 'Light-to-dark body shading' },
    ringWidth: { control: { type: 'number', min: 1, max: 6 }, description: 'Ring stroke width (px)' },
    ringColor: { control: 'color' },
    labelColor: { control: 'color' },
    dimColor: { control: 'color' },
    height: { control: 'text', description: 'Drawing area height (rem, %, vh)' },
    width: { control: 'text', description: 'Chart width (rem, %, vw, min())' },
    isLoading: { control: 'boolean' },
    isEmpty: { control: 'boolean' },
    isInvalid: { control: 'boolean' },
    disabled: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof IsometricCylinderChart>;

// ============================================================================
// SAMPLE DATA
// ============================================================================

const loadStatusData: IsometricCylinderChartData[] = [
  { label: 'Received', value: 120 },
  { label: 'In Progress', value: 80 },
  { label: 'Validated', value: 150 },
  { label: 'Loaded', value: 200 },
  { label: 'Failed Loads', value: 25 },
];

const claimsData: IsometricCylinderChartData[] = [
  { label: 'Submitted', value: 48250 },
  { label: 'Pending Review', value: 12400 },
  { label: 'Approved', value: 31875 },
  { label: 'Denied', value: 3950 },
];

const formatThousands = (value: number) =>
  value >= 1000 ? `${(value / 1000).toFixed(value >= 10000 ? 0 : 1)}K` : String(value);

// ============================================================================
// STATE STORIES (8 States)
// ============================================================================

/** **Default** - Labels inside the cylinders, theme colours */
export const Default: Story = {
  args: {
    data: loadStatusData,
  },
};

/** **Hover** - Hover a cylinder to see the tooltip */
export const Hover: Story = {
  args: {
    data: loadStatusData,
    title: 'Loads by Status',
  },
  parameters: {
    docs: { description: { story: 'Hover a cylinder to show its label and value in a tooltip. `onItemHover` fires in the Actions panel.' } },
  },
};

/** **Focus** - Keyboard navigation */
export const Focus: Story = {
  args: {
    data: loadStatusData,
    onItemClick: fn(),
  },
  parameters: {
    docs: {
      description: {
        story: 'Press Tab to focus a cylinder, then Arrow Left / Arrow Right to move between them. The tooltip follows focus; Escape hides it.',
      },
    },
  },
};

/** **Active / Selection** - Click a cylinder to select it; the others are dimmed */
export const Active: Story = {
  render: (args) => {
    const [selected, setSelected] = useState<number | null>(null);
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <Typography variant="body">
          Selected: {selected === null ? 'none' : `${loadStatusData[selected].label} (${loadStatusData[selected].value})`}
        </Typography>
        <IsometricCylinderChart
          {...args}
          data={loadStatusData}
          selectedIndex={selected}
          onItemClick={(_, index) => setSelected((prev) => (prev === index ? null : index))}
        />
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Click (or press Enter / Space on) a cylinder to select it; click it again to clear. Use `selectedIndex` + `onItemClick` to drive filtering elsewhere on the page.',
      },
    },
  },
};

/** **Disabled** - No hover, click or keyboard interaction */
export const Disabled: Story = {
  args: {
    data: loadStatusData,
    title: 'Loads by Status',
    disabled: true,
    onItemClick: fn(),
  },
};

/** **Loading** */
export const Loading: Story = {
  args: {
    data: [],
    isLoading: true,
    loadingMessage: 'Loading load summary...',
  },
};

/** **Empty** */
export const Empty: Story = {
  args: {
    data: [],
    isEmpty: true,
    emptyMessage: 'No loads for the selected period',
  },
};

/** **Error** */
export const Error: Story = {
  args: {
    data: [],
    isInvalid: true,
    errorMessage: 'Failed to load chart data. Please try again.',
  },
};

// ============================================================================
// VARIANT STORIES
// ============================================================================

/** **Labels Below** - Labels under each ring, useful for longer names */
export const LabelsBelow: Story = {
  args: {
    data: loadStatusData,
    labelPosition: 'below',
    height: '21rem',
  },
};

/** **With Title and Info Icon** */
export const WithTitle: Story = {
  args: {
    title: 'Loads by Status',
    data: loadStatusData,
    showInfoIcon: true,
    infoTooltipContent: 'Number of loads in each processing stage for the selected period',
  },
};

/** **Flat (no shading)** - Solid colour bodies */
export const Flat: Story = {
  args: {
    data: loadStatusData,
    shaded: false,
  },
};

/** **Custom Colours** - Palette, per-item colour and ring styling */
export const CustomColors: Story = {
  args: {
    data: [
      { label: 'On Time', value: 320, color: '#108808' },
      { label: 'Delayed', value: 140, color: '#CC970E' },
      { label: 'Critical', value: 45, color: '#D2093C' },
      { label: 'Unknown', value: 20 },
    ],
    colors: ['#2861BB'],
    ringColor: '#B9D1EC',
    ringWidth: 3,
  },
  parameters: {
    docs: {
      description: {
        story: '`colors` sets the palette (cycled), `data[].color` overrides a single cylinder, `ringColor` / `ringWidth` style the base rings and connectors.',
      },
    },
  },
};

/** **Value Formatter** - Large numbers shortened in the cap and tooltip */
export const ValueFormatter: Story = {
  args: {
    data: claimsData,
    valueFormatter: formatThousands,
  },
};

/** **Many Items** - Radius shrinks to fit the available width */
export const ManyItems: Story = {
  args: {
    data: [
      { label: 'Jan', value: 40 },
      { label: 'Feb', value: 65 },
      { label: 'Mar', value: 52 },
      { label: 'Apr', value: 90 },
      { label: 'May', value: 70 },
      { label: 'Jun', value: 110 },
      { label: 'Jul', value: 85 },
      { label: 'Aug', value: 120 },
    ],
  },
};

// ============================================================================
// SIZE STORIES
// ============================================================================

/** **Small** */
export const Small: Story = {
  args: {
    data: loadStatusData.slice(0, 3),
    height: '12.5rem',
    width: 'min(90vw, 22rem)',
  },
};

/** **Large** */
export const Large: Story = {
  args: {
    data: loadStatusData,
    height: '26rem',
    width: 'min(95vw, 56rem)',
    labelPosition: 'below',
  },
};

/** **Responsive** - Resize the browser; the chart redraws to fit */
export const Responsive: Story = {
  render: (args) => (
    <div style={{ width: '100%', resize: 'horizontal', overflow: 'auto', minWidth: '16rem', border: '1px dashed #D5D5D5', padding: '1rem' }}>
      <Typography variant="caption" style={{ marginBottom: '0.5rem' }}>
        Drag the bottom-right corner to resize the container.
      </Typography>
      <IsometricCylinderChart {...args} data={loadStatusData} width="100%" />
    </div>
  ),
};

// ============================================================================
// CUSTOMIZATION STORIES
// ============================================================================

/** **Custom Header** */
export const CustomHeader: Story = {
  args: {
    data: loadStatusData,
    customHeader: () => (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
        <Typography variant="headingM" weight="semibold">
          Load Pipeline
        </Typography>
        <Typography variant="caption">Updated 5 minutes ago</Typography>
      </div>
    ),
  },
};

/** **Custom Tooltip** - Extra details rendered inside the Lean IDS Tooltip */
export const CustomTooltip: Story = {
  args: {
    data: loadStatusData,
    customTooltip: (item) => {
      const total = loadStatusData.reduce((sum, d) => sum + d.value, 0);
      return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
          <Typography variant="body">Count: {item.value}</Typography>
          <Typography variant="caption">{((item.value / total) * 100).toFixed(1)}% of all loads</Typography>
        </div>
      );
    },
  },
};

/** **Custom Empty State** */
export const CustomEmptyState: Story = {
  args: {
    data: [],
    isEmpty: true,
    customEmptyState: () => (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', padding: '2.5rem' }}>
        <Typography variant="headingM" weight="semibold">
          Nothing to show yet
        </Typography>
        <Typography variant="body" align="center">
          Loads will appear here once the first file is received.
        </Typography>
      </div>
    ),
  },
};

/** **Event Callbacks** - Check the Actions panel */
export const EventCallbacks: Story = {
  args: {
    data: loadStatusData,
    onItemClick: fn(),
  },
};

// ============================================================================
// FORWARD REF & POLYMORPHISM
// ============================================================================

/** **ForwardRef** - Access the root DOM node */
export const ForwardRef: Story = {
  render: (args) => {
    const chartRef = useRef<HTMLDivElement>(null);
    const [info, setInfo] = useState('');
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <button
          type="button"
          style={{ alignSelf: 'flex-start' }}
          onClick={() => {
            const rect = chartRef.current?.getBoundingClientRect();
            setInfo(rect ? `Chart size: ${Math.round(rect.width)} × ${Math.round(rect.height)} px` : '');
          }}
        >
          Measure chart
        </button>
        {info && <Typography variant="body">{info}</Typography>}
        <IsometricCylinderChart {...args} ref={chartRef} data={loadStatusData} />
      </div>
    );
  },
};

/** **Polymorphic** - Rendered as a section element */
export const Polymorphic: Story = {
  args: {
    as: 'section',
    title: 'Rendered as <section>',
    data: loadStatusData,
  },
};

// ============================================================================
// INTEGRATION
// ============================================================================

/** **In DataVisualizationCard** */
export const InCard: Story = {
  render: (args) => {
    const [selected, setSelected] = useState<number | null>(null);
    return (
      <div style={{ width: 'min(90vw, 40rem)' }}>
        <DataVisualizationCard
          title="Load Summary"
          showInfoIcon
          infoTooltipContent="Loads by processing stage"
          showTimeRange
          timeRangeValue="Last 30 days"
        >
          <IsometricCylinderChart
            {...args}
            data={loadStatusData}
            labelPosition="below"
            selectedIndex={selected}
            onItemClick={(_, index) => setSelected((prev) => (prev === index ? null : index))}
          />
        </DataVisualizationCard>
      </div>
    );
  },
};
