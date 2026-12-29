/**
 * Card context — shares ids, appearance and state between Card and its sub-components.
 */

import { createContext, ReactNode, useContext } from 'react';
import { CardLoadingVariant, CardMediaPosition, CardOrientation, CardSize } from './Card.types';

export interface CardContextValue {
  titleId: string;
  descriptionId: string;
  size: CardSize;
  orientation: CardOrientation;
  mediaPosition: CardMediaPosition;
  mediaAspectRatio?: string;
  interactive: boolean;
  loadingLabel: string;
  headerDivider: boolean;
  footerDivider: boolean;
  bodyMaxHeight?: string;
  selectable: boolean;
  selected: boolean;
  showSelectionIndicator: boolean;
  disabled: boolean;
  isLoading: boolean;
  loadingVariant: CardLoadingVariant;
  skeletonLines: number;
  isEmpty: boolean;
  emptyTitle?: ReactNode;
  emptyMessage?: ReactNode;
  emptyIcon?: ReactNode;
  emptyAction?: ReactNode;
  isInvalid: boolean;
  errorMessage?: ReactNode;
  onRetry?: () => void;
  retryLabel: string;
  registerTitle: (present: boolean) => void;
  registerDescription: (present: boolean) => void;
  registerHeader: (present: boolean) => void;
}

export const CardContext = createContext<CardContextValue | null>(null);

export const useCardContext = () => useContext(CardContext);
