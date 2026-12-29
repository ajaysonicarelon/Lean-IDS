/**
 * Card component exports
 *
 * Props API:
 *   <Card title="Claims" description="Last 30 days" actions={<Button>View</Button>} footer={…}>Body</Card>
 *
 * Compound API (also available as named exports):
 *   <Card><Card.Header title="…" /><Card.Body>…</Card.Body><Card.Footer>…</Card.Footer></Card>
 */

export { Card } from './Card';
export {
  CardHeader,
  CardTitle,
  CardDescription,
  CardActions,
  CardBody,
  CardFooter,
  CardMedia,
} from './CardSections';

export type {
  CardProps,
  CardHeaderProps,
  CardTitleProps,
  CardDescriptionProps,
  CardActionsProps,
  CardBodyProps,
  CardFooterProps,
  CardMediaProps,
  CardVariant,
  CardSize,
  CardPadding,
  CardOrientation,
  CardMediaPosition,
  CardHeaderAlign,
  CardActionsPlacement,
  CardHeaderVerticalAlign,
  CardFooterAlign,
  CardLoadingVariant,
  CardTitleElement,
  CardRenderContext,
} from './Card.types';
