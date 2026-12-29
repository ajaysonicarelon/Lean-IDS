import type { Meta, StoryObj } from '@storybook/react';
import React, { useState } from 'react';
import styled from 'styled-components';
import { Button } from '../Button';
import { Icon } from '../Icon';
import { RadioButton } from '../RadioButton';
import { Select } from '../Select';
import { Typography } from '../Typography';
import { Panel } from './Panel';

const meta: Meta<typeof Panel> = {
  title: 'Components/Panel',
  component: Panel,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: `
# Panel

Container with a header (title + \`headerTools\`), a scrollable body, and an optional footer (\`footerContent\` + \`footerTools\`).

## Installation

\`\`\`bash
npm install @ajaysoni7832/lean-ids-components
\`\`\`

## Basic Usage

\`\`\`tsx
import { Panel, Select, Button } from '@ajaysoni7832/lean-ids-components';

<Panel
  title="Tickets by status"
  headerTools={
    <Select label="Period:" labelPosition="left" size="small" options={options} value={period} onChange={setPeriod} />
  }
  footerContent={<Typography variant="caption">Last updated today</Typography>}
  footerTools={
    <>
      <Button variant="secondary">Cancel</Button>
      <Button variant="primary">Save</Button>
    </>
  }
>
  Body content
</Panel>
\`\`\`

## Closable vs Non-closable

\`\`\`tsx
<Panel title="Dismissible" />                                // closable (default) – hides itself
<Panel title="Static" closable={false} />                    // non-closable
<Panel title="Controlled" open={open} onClose={() => setOpen(false)} />
\`\`\`

## Custom Title Template

Use \`titleIcon\` for a simple icon + title, or \`titleTemplate\` to render any component as the title.
Combine with \`bordered={false}\`, \`showDividers={false}\` and \`closable={false}\` for section headers that group other panels.

\`\`\`tsx
<Panel
  bordered={false}
  showDividers={false}
  closable={false}
  title="Incident Management"
  titleTemplate={({ title, titleId }) => (
    <SectionHeading id={titleId} icon={<Icon name="Warning" />}>{title}</SectionHeading>
  )}
>
  <Panel title="Incident Category" closable={false}>…</Panel>
</Panel>
\`\`\`

## Layout

- **Header** – rendered when there is a \`title\`, \`headerTools\` or a close button (\`closable\`, on by default). Tools are right-aligned; the close button is always last.
- **Body** – fills the remaining height and scrolls on overflow.
- **Footer** – rendered when there is \`footerContent\` (left) or \`footerTools\` (right).

## Features

✅ **forwardRef Support** - Ref goes to the root element
✅ **Polymorphic 'as' Prop** - Root renders as \`section\` by default
✅ **Header & Footer Tools** - Pass any actions (Button, Select, Icon, menus)
✅ **Closable** - Controlled (\`open\`) or uncontrolled (\`defaultOpen\`)
✅ **Override Points** - className/style for root, header, body and footer
✅ **Design Tokens** - No hardcoded colors or spacing

## Accessibility

- ✅ Root is labelled by the title (\`aria-labelledby\`)
- ✅ String titles render as \`h2\`
- ✅ Close button has a configurable \`aria-label\` (\`closeLabel\`)
- ✅ Focus-visible indicator on the close button
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    title: { control: 'text', description: 'Panel title (string or node)' },
    titleVariant: {
      control: 'select',
      options: ['headingXL', 'headingL', 'headingM', 'headingS', 'body'],
      description: 'Typography variant for a string title',
    },
    titleWeight: {
      control: 'select',
      options: ['regular', 'medium', 'semibold', 'bold'],
      description: 'Typography weight for a string title',
    },
    titleIcon: { control: false, description: 'Icon rendered before the default title' },
    titleTemplate: {
      control: false,
      description: 'Custom title template (node or `({ title, titleId, close }) => node`); replaces default title rendering',
    },
    headerTools: { control: false, description: 'Actions rendered on the right of the header' },
    footerContent: { control: false, description: 'Content rendered on the left of the footer' },
    footerTools: { control: false, description: 'Actions rendered on the right of the footer' },
    closable: {
      control: 'boolean',
      description: 'Render a close button in the header (pass `false` to hide)',
      table: { defaultValue: { summary: 'true' } },
    },
    open: { control: 'boolean', description: 'Controlled visibility' },
    defaultOpen: { control: 'boolean', description: 'Initial visibility (uncontrolled)' },
    onClose: { action: 'closed', description: 'Called when the close button is clicked' },
    closeLabel: { control: 'text', description: 'Accessible label for the close button' },
    showHeader: { control: 'boolean', description: 'Show/hide the header' },
    showFooter: { control: 'boolean', description: 'Show/hide the footer' },
    bordered: { control: 'boolean', description: 'Render an outer border' },
    showDividers: { control: 'boolean', description: 'Render header/footer dividers' },
    children: { control: false, description: 'Body content' },
  },
  decorators: [(Story) => <div style={{ height: 360, display: 'flex' }}><Story /></div>],
  args: {
    title: 'Panel Title',
    style: { flex: 1 },
    children: <Typography variant="body">Panel body content</Typography>,
  },
};

export default meta;
type Story = StoryObj<typeof Panel>;

export const Default: Story = {};

export const WithHeaderTools: Story = {
  args: {
    headerTools: (
      <>
        <Button variant="secondary" size="small" leadingIcon={<Icon name="Edit" size="small" />}>
          Edit
        </Button>
        <Button variant="tertiary" size="small">More</Button>
      </>
    ),
    closable: true,
  },
};

export const WithFooterTools: Story = {
  args: {
    closable: true,
    footerContent: <Typography variant="caption">Last updated 2 minutes ago</Typography>,
    footerTools: (
      <>
        <Button variant="secondary" size="medium">Cancel</Button>
        <Button variant="primary" size="medium">Save</Button>
      </>
    ),
  },
};

export const Borderless: Story = {
  args: { bordered: false, showDividers: false, footerTools: <Button size="medium">Apply</Button> },
};

export const NonClosable: Story = {
  name: 'Non-closable',
  args: {
    title: 'Non-closable panel',
    closable: false,
    headerTools: <Button variant="secondary" size="small">Edit</Button>,
  },
};

export const ClosableUncontrolled: Story = {
  name: 'Closable (uncontrolled)',
  args: {
    title: 'Closable panel',
    closable: true,
    children: <Typography variant="body">Click the close icon – the panel hides itself.</Typography>,
  },
};

export const ClosableControlled: Story = {
  name: 'Closable (controlled)',
  args: { title: 'Controlled panel', closable: true },
  render: (args) => {
    const [open, setOpen] = useState(true);
    return (
      <>
        <Panel {...args} open={open} onClose={() => setOpen(false)}>
          <Typography variant="body">Visibility is controlled by the parent via `open` + `onClose`.</Typography>
        </Panel>
        {!open && (
          <Button variant="primary" size="medium" onClick={() => setOpen(true)}>
            Reopen panel
          </Button>
        )}
      </>
    );
  },
};

const PERIOD_OPTIONS = [
  { value: '7', label: '7 Days' },
  { value: '15', label: '15 Days' },
  { value: '30', label: '30 Days' },
  { value: '90', label: '90 Days' },
];

const PeriodSelect = ({ value, onChange }: { value: string; onChange: (v: string) => void }) => (
  <Select
    label="Period:"
    labelPosition="left"
    size="small"
    options={PERIOD_OPTIONS}
    value={value}
    onChange={(v) => onChange(v as string)}
    style={{ minWidth: 240 }}
  />
);

const CenteredMessage = ({ children }: { children: React.ReactNode }) => (
  <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
    <Typography variant="body">{children}</Typography>
  </div>
);

export const SelectInHeader: Story = {
  name: 'Select as Header Tool',
  args: { title: 'Tickets by status', showDividers: false },
  render: (args) => {
    const [period, setPeriod] = useState('15');
    return (
      <Panel {...args} headerTools={<PeriodSelect value={period} onChange={setPeriod} />}>
        <CenteredMessage>
          There was an error
          <br />
          retrieving the data.
        </CenteredMessage>
      </Panel>
    );
  },
};

export const SelectInHeaderWithFooterButtons: Story = {
  name: 'Select in Header + Buttons in Footer',
  args: { title: 'Tickets by status' },
  render: (args) => {
    const [period, setPeriod] = useState('15');
    return (
      <Panel
        {...args}
        headerTools={<PeriodSelect value={period} onChange={setPeriod} />}
        footerContent={<Typography variant="caption">Showing last {period} days</Typography>}
        footerTools={
          <>
            <Button variant="secondary" size="medium" onClick={() => setPeriod('15')}>
              Reset
            </Button>
            <Button variant="primary" size="medium" leadingIcon={<Icon name="Download" size="small" />}>
              Export
            </Button>
          </>
        }
      >
        <CenteredMessage>Chart for the last {period} days</CenteredMessage>
      </Panel>
    );
  },
};

export const MultipleHeaderTools: Story = {
  name: 'Select + Buttons in Header',
  args: { title: 'Team performance', closable: true },
  render: (args) => {
    const [period, setPeriod] = useState('30');
    return (
      <Panel
        {...args}
        headerTools={
          <>
            <PeriodSelect value={period} onChange={setPeriod} />
            <Button variant="tertiary" size="small" leadingIcon={<Icon name="Refresh" size="small" />}>
              Refresh
            </Button>
          </>
        }
        footerTools={
          <>
            <Button variant="tertiary" size="medium">View details</Button>
            <Button variant="primary" size="medium">Open dashboard</Button>
          </>
        }
      >
        <CenteredMessage>Metrics for the last {period} days</CenteredMessage>
      </Panel>
    );
  },
};

export const FooterButtonsOnly: Story = {
  name: 'Buttons in Footer (form)',
  args: { title: 'Edit filters', closable: true },
  render: (args) => {
    const [status, setStatus] = useState('open');
    return (
      <Panel
        {...args}
        footerContent={
          <Button variant="tertiary" size="medium" onClick={() => setStatus('open')}>
            Clear
          </Button>
        }
        footerTools={
          <>
            <Button variant="secondary" size="medium">Cancel</Button>
            <Button variant="primary" size="medium" leadingIcon={<Icon name="Check" size="small" />}>
              Apply
            </Button>
          </>
        }
      >
        <Select
          label="Status"
          options={[
            { value: 'open', label: 'Open' },
            { value: 'in-progress', label: 'In progress' },
            { value: 'closed', label: 'Closed' },
          ]}
          value={status}
          onChange={(v) => setStatus(v as string)}
        />
      </Panel>
    );
  },
};

export const WithTitleIcon: Story = {
  name: 'Title with Icon',
  args: {
    title: 'Incident Category',
    titleIcon: <Icon name="Category" size="small" />,
    closable: false,
  },
};

// ---------------------------------------------------------------------------
// Custom title template: section heading with icon and trailing rule
// ---------------------------------------------------------------------------

const SectionHeading = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing[3]};
  width: 100%;
`;

const SectionRule = styled.span`
  flex: 1;
  height: ${({ theme }) => theme.borderWidth[1]};
  background: ${({ theme }) => theme.colors.semantic.border.default};
`;

const CardRow = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing[5]};
  flex: 1;
  min-height: 0;
`;

const CardPlaceholder = styled.div`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${({ theme }) => theme.colors.semantic.text.secondary};
`;

export const CustomTitleTemplate: Story = {
  name: 'Custom Title Template (Section)',
  decorators: [(Story) => <div style={{ display: 'flex' }}><Story /></div>],
  args: {
    title: 'Incident Management',
    bordered: false,
    showDividers: false,
    closable: false,
    bodyStyle: { paddingTop: 0 },
    titleTemplate: ({ title, titleId }) => (
      <SectionHeading>
        <Icon name="Warning" size="medium" />
        <Typography variant="headingM" weight="bold" as="h2">
          <span id={titleId}>{title}</span>
        </Typography>
        <SectionRule aria-hidden="true" />
      </SectionHeading>
    ),
  },
  render: (args) => {
    const [category, setCategory] = useState('edl');
    const [range, setRange] = useState('7d');
    return (
      <Panel {...args}>
        <CardRow>
          <Panel
            title="Incident Category"
            closable={false}
            showDividers={false}
            style={{ flex: 1, minHeight: 240 }}
            headerTools={
              <Select
                size="small"
                showLeadingIcon={false}
                options={[
                  { value: 'edl', label: 'EDL' },
                  { value: 'aws', label: 'AWS' },
                ]}
                value={category}
                onChange={(v) => setCategory(v as string)}
                style={{ width: 120 }}
              />
            }
          >
            <Typography variant="caption">Environment Issue – 1</Typography>
          </Panel>

          <Panel title="Cloud Service Type" closable={false} showDividers={false} style={{ flex: 1, minHeight: 240 }}>
            <CardPlaceholder>Chart</CardPlaceholder>
          </Panel>

          <Panel
            title="Timeline"
            closable={false}
            showDividers={false}
            style={{ flex: 1, minHeight: 240 }}
            headerTools={
              <>
                <RadioButton
                  name="timeline-range"
                  value="7d"
                  label="7 Days"
                  checked={range === '7d'}
                  onChange={() => setRange('7d')}
                />
                <RadioButton
                  name="timeline-range"
                  value="6m"
                  label="6 Months"
                  checked={range === '6m'}
                  onChange={() => setRange('6m')}
                />
              </>
            }
          >
            <CardPlaceholder>Timeline chart ({range === '7d' ? '7 days' : '6 months'})</CardPlaceholder>
          </Panel>
        </CardRow>
      </Panel>
    );
  },
};
