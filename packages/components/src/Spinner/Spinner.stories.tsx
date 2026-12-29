import type { Meta, StoryObj } from '@storybook/react';
import styled from 'styled-components';
import { Spinner } from './Spinner';
import { Skeleton } from '../Skeleton';
import { EmptyState } from '../EmptyState';
import { Button } from '../Button';
import { Typography } from '../Typography';
import FolderOpenIcon from '@mui/icons-material/FolderOpen';

const meta: Meta<typeof Spinner> = {
  title: 'Components/Feedback Primitives',
  component: Spinner,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: `
Shared loading and empty-state primitives used by **Card** and **Modal**.

- **Spinner** — \`role="status"\` with a visually hidden label
- **Skeleton** — decorative placeholders (\`aria-hidden\`); pair with \`aria-busy\` on the region
- **EmptyState** — icon, title, description and action
        `,
      },
    },
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Spinner>;

const Row = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${({ theme }) => theme.spacing[10]};
`;

const Column = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing[7]};
  max-width: 30rem;
`;

/** Spinner sizes. */
export const Spinners: Story = {
  render: () => (
    <Row>
      <Spinner size="small" />
      <Spinner size="medium" />
      <Spinner size="large" label="Loading claims" />
    </Row>
  ),
};

/** Skeleton variants. */
export const Skeletons: Story = {
  render: () => (
    <Column>
      <Typography variant="body" weight="semibold">Text lines</Typography>
      <Skeleton lines={3} />
      <Typography variant="body" weight="semibold">Rectangular</Typography>
      <Skeleton variant="rectangular" height="6rem" />
      <Typography variant="body" weight="semibold">Circular</Typography>
      <Skeleton variant="circular" height="2.5rem" />
    </Column>
  ),
};

/** EmptyState sizes and content. */
export const EmptyStates: Story = {
  render: () => (
    <Column>
      <EmptyState
        icon={<FolderOpenIcon />}
        title="No documents yet"
        description="Uploaded documents will appear here."
        action={<Button size="small" variant="secondary">Upload</Button>}
      />
      <EmptyState size="small" description="No results match your filters." />
    </Column>
  ),
};
