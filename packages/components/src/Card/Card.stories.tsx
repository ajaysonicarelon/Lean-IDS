/**
 * Card Storybook Stories
 * Comprehensive documentation — Typography component used in ALL examples.
 * No raw <h1>, <p> or other HTML text tags outside of Typography.
 */

import type { Meta, StoryObj } from '@storybook/react';
import { useRef, useState } from 'react';
import styled from 'styled-components';
import BarChartIcon from '@mui/icons-material/BarChart';
import FolderOpenIcon from '@mui/icons-material/FolderOpen';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import DownloadIcon from '@mui/icons-material/Download';
import EditIcon from '@mui/icons-material/Edit';
import ShieldIcon from '@mui/icons-material/Shield';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import MedicationIcon from '@mui/icons-material/Medication';

import { Card } from './Card';
import { Typography } from '../Typography';
import { Button } from '../Button';
import { Badge } from '../Badge';
import { Chip } from '../Chip';
import { Select } from '../Select';
import { Avatar } from '../Avatar';
import type { CardProps } from './Card.types';

// ─────────────────────────────────────────────────────────────────────────────
// META
// ─────────────────────────────────────────────────────────────────────────────

const meta: Meta<typeof Card> = {
  title: 'Components/Card',
  component: Card,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: `
A general-purpose content container. Place any content anywhere on a page or in a product.

**Sections (all optional):**
- **Header** — title, description (one-liner or paragraph), optional leading slot (icon / avatar), optional info tooltip, and a free **actions** slot on the other side (Button, Select, icons, Badge, text…)
- **Body** — any content
- **Footer** — any content (Buttons, Badges, Chips, Select, text…) with start / center / end / space-between alignment
- **Media** — full-bleed image / chart preview, vertical or horizontal

**Two authoring styles** (can be mixed):

\`\`\`tsx
import { Card, Button } from '@ajaysoni7832/lean-ids-components';

// 1. Props API — quickest
<Card
  title="Claims overview"
  description="Last 30 days"
  actions={<Button variant="secondary" size="small">View all</Button>}
  footer={<Button size="small">Open</Button>}
>
  Body content
</Card>

// 2. Compound API — full control
<Card>
  <Card.Header title="Claims overview" description="Last 30 days" actions={…} />
  <Card.Body>Body content</Card.Body>
  <Card.Footer align="space-between">…</Card.Footer>
</Card>
\`\`\`

**Appearance:** \`variant\` outlined · elevated · filled · ghost — \`size\` small · medium · large — \`padding\` none · small · medium · large — \`dividers\` — \`orientation\` vertical · horizontal — auto **nested** styling.

**Interactive:** \`onClick\` / \`href\` (clickable) and \`selectable\` (toggle, \`aria-pressed\`). Uses a native \`<button>\`/\`<a>\` overlay, so Buttons / Selects inside the card keep working and there are no nested interactive roles.

**States:** hover · focus-visible · active · disabled · selected · loading (skeleton / overlay) · empty · error (with retry).

**Accessibility:** \`role="group"\` + \`aria-labelledby\` the title, \`titleAs\` for correct heading level, \`aria-busy\` while loading, \`role="alert"\` for errors, keyboard focusable scroll body, logical (RTL-safe) CSS, forced-colors safe borders, reduced-motion support.
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: ['outlined', 'elevated', 'filled', 'ghost'] },
    size: { control: 'radio', options: ['small', 'medium', 'large'] },
    padding: { control: 'select', options: [undefined, 'none', 'small', 'medium', 'large'] },
    orientation: { control: 'radio', options: ['vertical', 'horizontal'] },
    headerAlign: { control: 'radio', options: ['start', 'center', 'end'] },
    actionsPlacement: { control: 'radio', options: ['start', 'end', 'bottom'] },
    headerVerticalAlign: { control: 'radio', options: ['start', 'center', 'end'] },
    footerAlign: { control: 'select', options: ['start', 'center', 'end', 'space-between'] },
    titleAs: { control: 'select', options: ['h2', 'h3', 'h4', 'h5', 'h6'] },
    loadingVariant: { control: 'radio', options: ['skeleton', 'overlay'] },
  },
};

export default meta;
type Story = StoryObj<typeof Card>;

// ─────────────────────────────────────────────────────────────────────────────
// STORY HELPERS (token-based, no hardcoded pixels)
// ─────────────────────────────────────────────────────────────────────────────

const Grid = styled.div<{ $min?: string }>`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(${({ $min }) => $min || '18rem'}, 1fr));
  gap: ${({ theme }) => theme.spacing[7]};
  align-items: start;
`;

const Stack = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing[7]};
`;

const Row = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${({ theme }) => theme.spacing[3]};
`;

const MediaPlaceholder = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  min-height: 8rem;
  background: ${({ theme }) => theme.colors.palette.primary[100]};
  color: ${({ theme }) => theme.colors.palette.primary[600]};

  svg {
    width: ${({ theme }) => theme.spacing[17]};
    height: ${({ theme }) => theme.spacing[17]};
  }
`;

const IconCircle = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: ${({ theme }) => theme.spacing[14]};
  height: ${({ theme }) => theme.spacing[14]};
  border-radius: ${({ theme }) => theme.borderRadius.full};
  background: ${({ theme }) => theme.colors.palette.primary[100]};
  color: ${({ theme }) => theme.colors.palette.primary[600]};
`;

const BodyText = ({ children }: { children: React.ReactNode }) => (
  <Typography variant="body" as="p" style={{ margin: 0 }}>
    {children}
  </Typography>
);

const MoreButton = ({ label = 'More options' }: { label?: string }) => (
  <Button variant="tertiary" size="small" showLabel={false} aria-label={label} leadingIcon={<MoreVertIcon fontSize="small" />}>
    {label}
  </Button>
);

const rangeOptions = [
  { value: '7d', label: 'Last 7 days' },
  { value: '30d', label: 'Last 30 days' },
  { value: '6m', label: 'Last 6 months' },
];

const RangeSelect = () => {
  const [value, setValue] = useState('30d');
  return (
    <Select
      label=""
      aria-label="Time range"
      options={rangeOptions}
      value={value}
      onChange={(v) => setValue(Array.isArray(v) ? v[0] : v)}
      size="small"
      helperText=""
      showLeadingIcon={false}
    />
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// 1. PLAYGROUND
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Playground — every prop is wired to Storybook controls.
 */
export const Playground: Story = {
  args: {
    title: 'Claims overview',
    description: 'Summary of submitted, approved and denied claims.',
    variant: 'outlined',
    size: 'medium',
    headerAlign: 'start',
    actionsPlacement: 'end',
    footerAlign: 'end',
    maxWidth: '32rem',
  },
  render: (args: CardProps) => (
    <Card
      {...args}
      actions={<Button variant="secondary" size="small">View all</Button>}
      footer={
        <>
          <Button variant="tertiary" size="small">Cancel</Button>
          <Button size="small">Open claims</Button>
        </>
      }
    >
      <BodyText>1,284 claims were processed this month. 92% were approved within 48 hours.</BodyText>
    </Card>
  ),
};

// ─────────────────────────────────────────────────────────────────────────────
// 2. SECTION COMBINATIONS
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Header and footer are optional — a Card can be body-only, header-only, or any combination.
 */
export const SectionCombinations: Story = {
  render: () => (
    <Grid>
      <Card>
        <BodyText>Body only — no header or footer is rendered and no empty dividers appear.</BodyText>
      </Card>
      <Card title="Header only" description="Title and description with no body." />
      <Card title="Header + body">
        <BodyText>Typical content card.</BodyText>
      </Card>
      <Card footer={<Button size="small">Continue</Button>}>
        <BodyText>Body + footer, no header.</BodyText>
      </Card>
      <Card
        title="Header + body + footer"
        description="All three sections."
        footer={<Button size="small">Save</Button>}
      >
        <BodyText>Full card.</BodyText>
      </Card>
    </Grid>
  ),
};

// ─────────────────────────────────────────────────────────────────────────────
// 3. HEADER ACTIONS SLOT
// ─────────────────────────────────────────────────────────────────────────────

/**
 * The `actions` slot accepts anything: buttons, Select, icon buttons, Badge, plain text.
 * On narrow widths the actions wrap below the title automatically.
 */
export const HeaderActions: Story = {
  render: () => (
    <Grid $min="20rem">
      <Card title="With button" actions={<Button variant="secondary" size="small">View all</Button>}>
        <BodyText>Secondary action next to the title.</BodyText>
      </Card>
      <Card title="With Select" description="Time range filter" actions={<RangeSelect />}>
        <BodyText>Dropdown in the header — useful for dashboards.</BodyText>
      </Card>
      <Card
        title="With icon buttons"
        actions={
          <>
            <Button variant="tertiary" size="small" showLabel={false} aria-label="Download" leadingIcon={<DownloadIcon fontSize="small" />}>
              Download
            </Button>
            <Button variant="tertiary" size="small" showLabel={false} aria-label="Edit" leadingIcon={<EditIcon fontSize="small" />}>
              Edit
            </Button>
            <MoreButton />
          </>
        }
      >
        <BodyText>Multiple icon-only actions (each with an aria-label).</BodyText>
      </Card>
      <Card title="With badge" actions={<Badge label="Active" type="success" />}>
        <BodyText>Status badge in the header.</BodyText>
      </Card>
      <Card
        title="With text"
        actions={<Typography variant="caption">Updated 5 min ago</Typography>}
      >
        <BodyText>Plain text in the actions slot.</BodyText>
      </Card>
    </Grid>
  ),
};

// ─────────────────────────────────────────────────────────────────────────────
// 4. HEADER ALIGNMENT
// ─────────────────────────────────────────────────────────────────────────────

/**
 * `headerAlign` aligns the title block (start / center / end).
 * `actionsPlacement` puts the actions at the end (default), start, or below the title.
 * `headerVerticalAlign` aligns leading / title / actions vertically.
 */
export const HeaderAlignment: Story = {
  render: () => (
    <Stack>
      <Grid $min="20rem">
        {(['start', 'center', 'end'] as const).map((align) => (
          <Card key={align} title={`headerAlign="${align}"`} description="Title block alignment" headerAlign={align}>
            <BodyText>Body content</BodyText>
          </Card>
        ))}
      </Grid>
      <Grid $min="20rem">
        {(['end', 'start', 'bottom'] as const).map((placement) => (
          <Card
            key={placement}
            title={`actionsPlacement="${placement}"`}
            description="Where the actions slot sits"
            actionsPlacement={placement}
            actions={<Button variant="secondary" size="small">Action</Button>}
          >
            <BodyText>Body content</BodyText>
          </Card>
        ))}
      </Grid>
      <Grid $min="20rem">
        {(['start', 'center', 'end'] as const).map((v) => (
          <Card
            key={v}
            title={`headerVerticalAlign="${v}"`}
            description="A longer description that wraps onto a second line so the vertical alignment is visible."
            headerVerticalAlign={v}
            leading={<IconCircle><BarChartIcon fontSize="small" /></IconCircle>}
            actions={<MoreButton />}
          />
        ))}
      </Grid>
    </Stack>
  ),
};

// ─────────────────────────────────────────────────────────────────────────────
// 5. HEADER EXTRAS
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Leading slot (icon / avatar), info tooltip next to the title, line clamping,
 * and `titleAs` to choose the correct heading level for the page outline.
 */
export const HeaderExtras: Story = {
  render: () => (
    <Grid $min="20rem">
      <Card
        title="Dr. Jane Cooper"
        description="Primary care physician"
        leading={<Avatar initials="JC" size="medium" />}
        actions={<Badge label="In network" type="success" />}
      >
        <BodyText>Avatar in the leading slot.</BodyText>
      </Card>
      <Card
        title="Coverage"
        description="Medical plan"
        leading={<IconCircle><ShieldIcon fontSize="small" /></IconCircle>}
      >
        <BodyText>Icon in the leading slot.</BodyText>
      </Card>
      <Card
        title="Member satisfaction"
        titleInfo="Calculated from post-visit surveys over the selected period."
        description="Hover or focus the info icon"
      >
        <BodyText>Info tooltip next to the title.</BodyText>
      </Card>
      <Card
        title="A very long card title that would normally wrap onto multiple lines in narrow layouts"
        titleLines={1}
        description="Descriptions can be a one-liner or a full paragraph. When space is limited, clamp them with descriptionLines so the layout stays consistent across cards in a grid."
        descriptionLines={2}
      >
        <BodyText>titleLines={'{1}'} and descriptionLines={'{2}'}</BodyText>
      </Card>
      <Card title="Rendered as h2" titleAs="h2" description='titleAs="h2"'>
        <BodyText>Pick the heading level that fits where the card sits in the page.</BodyText>
      </Card>
    </Grid>
  ),
};

// ─────────────────────────────────────────────────────────────────────────────
// 6. FOOTER
// ─────────────────────────────────────────────────────────────────────────────

/**
 * The footer accepts any content: Buttons, Badges, Chips, Select, text.
 * `footerAlign` = start · center · end (default) · space-between.
 */
export const FooterContent: Story = {
  render: () => (
    <Grid $min="22rem">
      <Card
        title="Buttons"
        footer={
          <>
            <Button variant="tertiary" size="small">Cancel</Button>
            <Button size="small">Submit</Button>
          </>
        }
      >
        <BodyText>footerAlign="end" (default)</BodyText>
      </Card>
      <Card
        title="Space between"
        footerAlign="space-between"
        footer={
          <>
            <Typography variant="caption">Updated 2 hours ago</Typography>
            <Button variant="secondary" size="small">Details</Button>
          </>
        }
      >
        <BodyText>Text on one side, action on the other.</BodyText>
      </Card>
      <Card
        title="Badges & chips"
        footerAlign="start"
        footer={
          <>
            <Badge label="Pending" type="warning" />
            <Chip label="Dental" size="small" />
            <Chip label="Vision" size="small" />
          </>
        }
      >
        <BodyText>footerAlign="start"</BodyText>
      </Card>
      <Card title="Select in footer" footerAlign="space-between" footer={<><Typography variant="caption">Range</Typography><RangeSelect /></>}>
        <BodyText>Any component works in the footer.</BodyText>
      </Card>
      <Card title="Centered" footerAlign="center" footer={<Button variant="tertiary" size="small">Load more</Button>}>
        <BodyText>footerAlign="center"</BodyText>
      </Card>
    </Grid>
  ),
};

// ─────────────────────────────────────────────────────────────────────────────
// 7. VARIANTS
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Visual surface styles.
 */
export const Variants: Story = {
  render: () => (
    <Grid>
      {(['outlined', 'elevated', 'filled', 'ghost'] as const).map((variant) => (
        <Card key={variant} variant={variant} title={variant} description={`variant="${variant}"`}>
          <BodyText>Surface style example.</BodyText>
        </Card>
      ))}
    </Grid>
  ),
};

// ─────────────────────────────────────────────────────────────────────────────
// 8. SIZES & PADDING
// ─────────────────────────────────────────────────────────────────────────────

/**
 * `size` scales typography and gaps; `padding` defaults to `size` and can be overridden.
 * Use `padding="none"` for full-bleed content such as tables or charts.
 */
export const SizesAndPadding: Story = {
  render: () => (
    <Stack>
      <Grid>
        {(['small', 'medium', 'large'] as const).map((size) => (
          <Card key={size} size={size} title={`size="${size}"`} description="Title, description and gap scale" actions={<MoreButton />}>
            <BodyText>Body content</BodyText>
          </Card>
        ))}
      </Grid>
      <Grid>
        {(['none', 'small', 'medium', 'large'] as const).map((padding) => (
          <Card key={padding} padding={padding}>
            <MediaPlaceholder>
              <Typography variant="body">padding="{padding}"</Typography>
            </MediaPlaceholder>
          </Card>
        ))}
      </Grid>
    </Stack>
  ),
};

// ─────────────────────────────────────────────────────────────────────────────
// 9. DIVIDERS
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Full-bleed dividers between sections: `dividers`, or `headerDivider` / `footerDivider` individually.
 */
export const Dividers: Story = {
  render: () => (
    <Grid>
      <Card title="dividers" description="Both dividers" dividers footer={<Button size="small">Save</Button>}>
        <BodyText>Body content</BodyText>
      </Card>
      <Card title="headerDivider" headerDivider actions={<MoreButton />}>
        <BodyText>Body content</BodyText>
      </Card>
      <Card title="footerDivider" footerDivider footer={<Button size="small">Save</Button>}>
        <BodyText>Body content</BodyText>
      </Card>
    </Grid>
  ),
};

// ─────────────────────────────────────────────────────────────────────────────
// 10. MEDIA & ORIENTATION
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Media renders full-bleed. In horizontal orientation the media sits beside the content
 * and automatically stacks when the card gets too narrow.
 */
export const MediaAndOrientation: Story = {
  render: () => (
    <Stack>
      <Grid>
        <Card
          title="Media on top"
          description='mediaPosition="start"'
          media={<MediaPlaceholder><BarChartIcon /></MediaPlaceholder>}
          mediaAspectRatio="16 / 9"
          footer={<Button size="small">Open</Button>}
        >
          <BodyText>Vertical card with media.</BodyText>
        </Card>
        <Card
          title="Media at bottom"
          description='mediaPosition="end"'
          mediaPosition="end"
          media={<MediaPlaceholder><BarChartIcon /></MediaPlaceholder>}
        >
          <BodyText>Media after the content.</BodyText>
        </Card>
      </Grid>
      <Card
        orientation="horizontal"
        mediaWidth="35%"
        title="Horizontal card"
        description='orientation="horizontal" — resize the viewport to see it stack.'
        media={<MediaPlaceholder><LocalHospitalIcon /></MediaPlaceholder>}
        actions={<Badge label="New" type="info" />}
        footer={<Button size="small">Find a doctor</Button>}
        maxWidth="48rem"
      >
        <BodyText>Media beside the content, wrapping below when width is limited.</BodyText>
      </Card>
      <Card
        orientation="horizontal"
        mediaPosition="end"
        mediaWidth="35%"
        title="Media on the end side"
        media={<MediaPlaceholder><MedicationIcon /></MediaPlaceholder>}
        maxWidth="48rem"
      >
        <BodyText>Horizontal with mediaPosition="end".</BodyText>
      </Card>
    </Stack>
  ),
};

// ─────────────────────────────────────────────────────────────────────────────
// 11. STATES
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Loading (skeleton or overlay), empty, error (with retry) and disabled.
 */
export const States: Story = {
  render: () => {
    const [retrying, setRetrying] = useState(false);
    return (
      <Grid>
        <Card title="Loading — skeleton" description="Default loading" isLoading>
          <BodyText>Hidden while loading</BodyText>
        </Card>
        <Card title="Loading — overlay" loadingVariant="overlay" isLoading footer={<Button size="small">Save</Button>}>
          <BodyText>Content stays visible behind a spinner overlay.</BodyText>
        </Card>
        <Card
          title="Empty"
          isEmpty
          emptyIcon={<FolderOpenIcon />}
          emptyTitle="No documents yet"
          emptyMessage="Uploaded documents will appear here."
          emptyAction={<Button variant="secondary" size="small">Upload</Button>}
        />
        <Card
          title="Error"
          isInvalid
          isLoading={retrying}
          errorMessage="We couldn't load your claims."
          onRetry={() => {
            setRetrying(true);
            setTimeout(() => setRetrying(false), 1500);
          }}
        />
        <Card title="Disabled" disabled footer={<Button size="small">Open</Button>}>
          <BodyText>Interaction is blocked and the card is dimmed.</BodyText>
        </Card>
      </Grid>
    );
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// 12. CLICKABLE
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Whole-card click (`onClick`) or link (`href`, optionally with `linkComponent` for routers).
 * Inner Buttons still work independently — they never trigger the card action.
 * Tab to the card to see the focus ring; press Enter to activate.
 */
export const Clickable: Story = {
  render: () => {
    const [log, setLog] = useState('Click a card or its inner button');
    return (
      <Stack>
        <Typography variant="caption">{log}</Typography>
        <Grid>
          <Card
            title="Clickable card"
            description="onClick on the whole card"
            onClick={() => setLog('Card clicked')}
            actions={<Button variant="secondary" size="small" onClick={() => setLog('Inner button clicked')}>Inner action</Button>}
          >
            <BodyText>Hover, focus and press states are applied.</BodyText>
          </Card>
          <Card title="Link card" description='href="#card"' href="#card" variant="elevated">
            <BodyText>Renders a native anchor overlay.</BodyText>
          </Card>
          <Card title="Disabled clickable" onClick={() => setLog('Should not fire')} disabled>
            <BodyText>No interaction.</BodyText>
          </Card>
          <Card actionLabel="Open billing summary" onClick={() => setLog('Untitled card clicked')}>
            <BodyText>No title — uses actionLabel as the accessible name.</BodyText>
          </Card>
        </Grid>
      </Stack>
    );
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// 13. SELECTABLE
// ─────────────────────────────────────────────────────────────────────────────

const plans = [
  { id: 'bronze', title: 'Bronze', price: '$210 / month', description: 'Lower premium, higher deductible.' },
  { id: 'silver', title: 'Silver', price: '$320 / month', description: 'Balanced premium and deductible.' },
  { id: 'gold', title: 'Gold', price: '$450 / month', description: 'Higher premium, lowest deductible.' },
];

/**
 * Selectable cards act as toggle buttons (`aria-pressed`). Use controlled `selected`
 * for single-select groups or uncontrolled `defaultSelected` for multi-select.
 */
export const Selectable: Story = {
  render: () => {
    const [plan, setPlan] = useState('silver');
    return (
      <Stack>
        <Typography variant="body" weight="semibold">Single select (controlled)</Typography>
        <Grid role="group" aria-label="Choose a plan">
          {plans.map((p) => (
            <Card
              key={p.id}
              selectable
              selected={plan === p.id}
              onSelectedChange={() => setPlan(p.id)}
              title={p.title}
              description={p.description}
              footer={<Typography variant="body" weight="semibold">{p.price}</Typography>}
              footerAlign="start"
            />
          ))}
        </Grid>
        <Typography variant="body" weight="semibold">Multi select (uncontrolled)</Typography>
        <Grid $min="14rem">
          {['Dental', 'Vision', 'Hearing'].map((name, i) => (
            <Card key={name} selectable defaultSelected={i === 0} size="small" title={name} description="Add-on coverage" />
          ))}
          <Card selectable actionLabel="Telehealth add-on" size="small">
            <BodyText>No header — the indicator floats in the corner.</BodyText>
          </Card>
        </Grid>
      </Stack>
    );
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// 14. NESTED
// ─────────────────────────────────────────────────────────────────────────────

/**
 * A Card inside a Card is detected automatically and uses smaller radius / lighter elevation.
 */
export const Nested: Story = {
  render: () => (
    <Card title="Member profile" description="Nested cards are styled automatically" maxWidth="40rem">
      <Grid $min="14rem">
        <Card variant="filled" size="small" title="Plan">
          <BodyText>Gold PPO</BodyText>
        </Card>
        <Card variant="filled" size="small" title="Member ID">
          <BodyText>XJH-2384-11</BodyText>
        </Card>
      </Grid>
    </Card>
  ),
};

// ─────────────────────────────────────────────────────────────────────────────
// 15. EQUAL HEIGHT GRID
// ─────────────────────────────────────────────────────────────────────────────

/**
 * `fullHeight` stretches cards to the row height so footers line up.
 */
export const EqualHeightGrid: Story = {
  render: () => (
    <Grid style={{ alignItems: 'stretch' }}>
      {[
        'Short description.',
        'A much longer description that takes up several lines so this card is naturally taller than its neighbours in the row.',
        'Medium length description text.',
      ].map((text, i) => (
        <Card key={i} fullHeight title={`Card ${i + 1}`} footer={<Button size="small">Action</Button>}>
          <BodyText>{text}</BodyText>
        </Card>
      ))}
    </Grid>
  ),
};

// ─────────────────────────────────────────────────────────────────────────────
// 16. COMPOUND API
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Compound sub-components give full control over structure:
 * Card.Media, Card.Header, Card.Title, Card.Description, Card.Actions, Card.Body, Card.Footer.
 */
export const CompoundAPI: Story = {
  render: () => (
    <Grid $min="22rem">
      <Card variant="elevated">
        <Card.Media aspectRatio="16 / 9">
          <MediaPlaceholder><BarChartIcon /></MediaPlaceholder>
        </Card.Media>
        <Card.Header
          title="Utilization"
          description="Card.Header with props"
          actions={<RangeSelect />}
          divider
        />
        <Card.Body maxHeight="8rem">
          <Stack>
            {Array.from({ length: 6 }, (_, i) => (
              <BodyText key={i}>Scrollable body row {i + 1} — keyboard focusable when it scrolls.</BodyText>
            ))}
          </Stack>
        </Card.Body>
        <Card.Footer align="space-between" divider>
          <Typography variant="caption">6 items</Typography>
          <Button size="small">Export</Button>
        </Card.Footer>
      </Card>
      <Card>
        <Card.Header>
          <Row>
            <Card.Title as="h4">Fully custom header</Card.Title>
            <Badge label="Beta" type="info" />
          </Row>
          <Card.Description>Built from Card.Title + Card.Description + any component.</Card.Description>
        </Card.Header>
        <Card.Body>
          <BodyText>ARIA relationships are wired automatically.</BodyText>
        </Card.Body>
      </Card>
    </Grid>
  ),
};

// ─────────────────────────────────────────────────────────────────────────────
// 17. CUSTOM HEADER / FOOTER (render props)
// ─────────────────────────────────────────────────────────────────────────────

/**
 * `customHeader` / `customFooter` replace the sections and receive context
 * (`titleId`, `descriptionId`, `selected`, `disabled`, `isLoading`).
 */
export const CustomHeaderFooter: Story = {
  render: () => (
    <Card
      maxWidth="30rem"
      selectable
      defaultSelected
      actionLabel="Custom card"
      customHeader={({ selected }) => (
        <Row>
          <Typography variant="headingS" weight="semibold" as="h3">Custom header</Typography>
          <Badge label={selected ? 'Selected' : 'Not selected'} type={selected ? 'success' : 'neutral'} />
        </Row>
      )}
      customFooter={({ isLoading }) => (
        <Row>
          <Button size="small" disabled={isLoading}>Render-prop footer</Button>
        </Row>
      )}
    >
      <BodyText>Click the card to toggle selection; the header badge updates from context.</BodyText>
    </Card>
  ),
};

// ─────────────────────────────────────────────────────────────────────────────
// 18. FORWARD REF & POLYMORPHISM
// ─────────────────────────────────────────────────────────────────────────────

/**
 * `ref` exposes the root DOM node; `as` changes the root element (section, article, li…).
 */
export const WithRefAndAs: Story = {
  render: () => {
    const ref = useRef<HTMLElement>(null);
    const [info, setInfo] = useState('');
    return (
      <Stack>
        <Card
          ref={ref}
          as="article"
          title='Rendered as <article>'
          description="Use the ref to measure or scroll"
          actions={
            <Button
              variant="secondary"
              size="small"
              onClick={() => setInfo(`${ref.current?.tagName} — ${Math.round(ref.current?.getBoundingClientRect().width ?? 0)} px wide`)}
            >
              Measure
            </Button>
          }
          maxWidth="30rem"
        >
          <BodyText>{info || 'Click Measure'}</BodyText>
        </Card>
      </Stack>
    );
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// 19. DASHBOARD EXAMPLE
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Real-world composition: dashboard widgets with Select filters, full-bleed content and footers.
 */
export const DashboardExample: Story = {
  render: () => (
    <Grid $min="20rem">
      <Card title="Open claims" titleInfo="Claims not yet adjudicated" actions={<RangeSelect />} footer={<Button variant="tertiary" size="small">View report</Button>}>
        <Typography variant="displayS" as="p" style={{ margin: 0 }}>1,284</Typography>
      </Card>
      <Card title="Prior authorizations" description="Awaiting review" actions={<Badge label="12 urgent" type="error" />} dividers footerAlign="space-between" footer={<><Typography variant="caption">Updated 5 min ago</Typography><Button size="small">Review</Button></>}>
        <BodyText>38 requests pending decision.</BodyText>
      </Card>
      <Card title="Care team" dividers footer={<Button variant="tertiary" size="small">Manage</Button>}>
        <Stack>
          {['Jane Cooper', 'Wade Warren', 'Esther Howard'].map((name) => (
            <Row key={name}>
              <Avatar initials={name.split(' ').map((n) => n[0]).join('')} size="small" />
              <Typography variant="body">{name}</Typography>
            </Row>
          ))}
        </Stack>
      </Card>
    </Grid>
  ),
};
