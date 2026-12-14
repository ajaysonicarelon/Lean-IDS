import { CSSProperties, ElementType, HTMLAttributes, ReactNode } from 'react';
import type { TypographyVariant, TypographyWeight } from '../Typography';

/**
 * Context passed to a `titleTemplate` render function.
 */
export interface PanelTitleTemplateProps {
  /** The `title` prop value */
  title?: ReactNode;
  /** Id used by the panel's aria-labelledby */
  titleId: string;
  /** Close the panel (same as clicking the close button) */
  close: () => void;
}

/**
 * Panel Component Props
 *
 * A container with a header (title + tools), a body, and an optional footer (content + tools).
 */
export interface PanelProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  // ===== POLYMORPHISM =====
  /**
   * Render the panel root as a different HTML element or custom component.
   * @default 'section'
   */
  as?: ElementType;

  // ===== HEADER =====
  /**
   * Panel title. Strings are rendered with Typography; nodes are rendered as-is.
   */
  title?: ReactNode;

  /**
   * Typography variant for a string title.
   * @default 'headingS'
   */
  titleVariant?: TypographyVariant;

  /**
   * Typography weight for a string title.
   * @default 'semibold'
   */
  titleWeight?: TypographyWeight;

  /**
   * Icon rendered before the default title.
   * @example titleIcon={<Icon name="Warning" size="small" />}
   */
  titleIcon?: ReactNode;

  /**
   * Custom title template. Replaces the default title rendering (icon + Typography).
   * Pass a node, or a function that receives the title context.
   * Set `id={titleId}` on your heading element to keep the panel's aria-labelledby wired up.
   * @example titleTemplate={({ title }) => <SectionHeading icon={<WarningIcon />}>{title}</SectionHeading>}
   */
  titleTemplate?: ReactNode | ((props: PanelTitleTemplateProps) => ReactNode);

  /**
   * Actions rendered on the right side of the header (buttons, icons, menus).
   * @example headerTools={<Button size="small">Edit</Button>}
   */
  headerTools?: ReactNode;

  // ===== CLOSABLE =====
  /**
   * Render a close button as the last header tool. Pass `false` to hide it.
   * @default true
   */
  closable?: boolean;

  /**
   * Controlled visibility. When omitted, the panel manages its own visibility
   * and hides itself when the close button is clicked.
   */
  open?: boolean;

  /**
   * Initial visibility in uncontrolled mode.
   * @default true
   */
  defaultOpen?: boolean;

  /**
   * Called when the close button is clicked.
   */
  onClose?: () => void;

  /**
   * Accessible label for the close button.
   * @default 'Close panel'
   */
  closeLabel?: string;

  /**
   * Show/hide the header. Hidden automatically when there is no title, tools or close button.
   * @default true
   */
  showHeader?: boolean;

  // ===== BODY =====
  /**
   * Panel body content. The body fills the remaining height and scrolls on overflow.
   */
  children?: ReactNode;

  // ===== FOOTER =====
  /**
   * Content rendered on the left side of the footer.
   */
  footerContent?: ReactNode;

  /**
   * Actions rendered on the right side of the footer.
   * @example footerTools={<><Button variant="secondary">Cancel</Button><Button>Save</Button></>}
   */
  footerTools?: ReactNode;

  /**
   * Show/hide the footer. Hidden automatically when there is no footer content or tools.
   * @default true
   */
  showFooter?: boolean;

  // ===== APPEARANCE =====
  /**
   * Render an outer border around the panel.
   * @default true
   */
  bordered?: boolean;

  /**
   * Render dividers between header/body and body/footer.
   * @default true
   */
  showDividers?: boolean;

  // ===== STYLING OVERRIDES =====
  className?: string;
  style?: CSSProperties;
  headerClassName?: string;
  headerStyle?: CSSProperties;
  bodyClassName?: string;
  bodyStyle?: CSSProperties;
  footerClassName?: string;
  footerStyle?: CSSProperties;
}
