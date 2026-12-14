/**
 * Select Component
 * 
 * A dropdown select component with search, single/multiple selection support.
 * Reuses existing Lean DS components: InputField, Checkbox, RadioButton, Icon, HelpingText, FieldImportance
 * Based on Figma design: node-id=3634-908
 * 
 * Enhanced with Component Maturity Checklist (7 Pillars):
 * - forwardRef support
 * - Polymorphic 'as' prop
 * - Loading and empty states
 * - Multiple className override points
 * - Comprehensive event callbacks
 * - Full keyboard navigation
 * - Design tokens (no hardcoded values)
 * - Performance optimized (memoization, debouncing, virtual scrolling)
 */

import { zIndex } from '@ajaysoni7832/lean-ids-tokens';
import { debounce } from 'lodash';
import React, { forwardRef, useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import styled from 'styled-components';
import { Checkbox } from '../Checkbox';
import { Chip } from '../Chip';
import { FieldImportance } from '../FieldImportance';
import { HelpingText } from '../HelpingText';
import { Icon } from '../Icon';
import { InputField } from '../InputField';
import { RadioButton } from '../RadioButton';
import { Tooltip } from '../Tooltip';
import { Typography } from '../Typography';
import { SelectProps } from './Select.types';

// Lazy load react-window for virtual scrolling (optional peer dependency)
let FixedSizeList: any = null;
try {
  // @ts-ignore - dynamic require for optional peer dependency
  const reactWindow = require('react-window');
  FixedSizeList = reactWindow.FixedSizeList;
} catch (e) {
  // react-window not installed - virtualization will be disabled
}

// ============================================================================
// STYLED COMPONENTS
// ============================================================================

const SelectWrapper = styled.div`
  position: relative;
  width: 100%;
`;

const DropdownContainer = styled.div<{
  $isOpen: boolean;
  $direction: 'below' | 'above';
  $maxHeight: number;
  $top: number;
  $bottom: number;
  $left: number;
  $width: number;
}>`
  /* Fixed + portaled so the panel never affects parent layout or gets clipped by overflow */
  position: fixed;
  /* Flip between below and above based on available viewport space */
  ${({ $direction, $top, $bottom, theme }) =>
    $direction === 'above'
      ? `bottom: calc(${$bottom}px + ${theme.spacing[1]});`
      : `top: calc(${$top}px + ${theme.spacing[1]});`}
  left: ${({ $left }) => `${$left}px`};
  width: ${({ $width }) => `${$width}px`};
  box-sizing: border-box;
  max-height: ${({ $maxHeight }) => `${$maxHeight}px`};
  background: ${({ theme }) => theme.colors.palette.neutral[50]};
  border: ${({ theme }) => theme.borderWidth[1]} solid ${({ theme }) => theme.colors.palette.neutral[500]};
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  box-shadow: ${({ theme }) => theme.shadows.md};
  z-index: ${zIndex.popover};
  overflow-y: auto;
  overflow-x: hidden;
  display: ${({ $isOpen }) => ($isOpen ? 'block' : 'none')};
  transition: opacity 0.2s ease-in-out;
`;

const OptionItem = styled.div<{ $selected: boolean; $disabled: boolean; $focused: boolean }>`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing[2]};
  padding: ${({ theme }) => `${theme.spacing[2]} ${theme.spacing[3]}`};
  cursor: ${({ $disabled }) => ($disabled ? 'not-allowed' : 'pointer')};
  background: ${({ theme, $selected, $focused }) => {
    if ($focused) return theme.colors.semantic.background.secondary;
    if ($selected) return theme.colors.palette.primary[50];
    return theme.colors.palette.neutral[50];
  }};
  opacity: ${({ $disabled }) => ($disabled ? 0.5 : 1)};
  font-family: ${({ theme }) => theme.fonts.primary};
  font-size: ${({ theme }) => theme.fontSizes[14]};
  font-weight: ${({ theme, $selected }) => ($selected ? theme.fontWeights.medium : theme.fontWeights.regular)};
  color: ${({ theme }) => theme.colors.palette.neutral[900]};
  transition: background 0.2s ease-in-out;

  &:hover {
    background: ${({ theme, $disabled }) => ($disabled ? theme.colors.palette.neutral[50] : theme.colors.semantic.background.secondary)};
  }
  
  &:active {
    background: ${({ theme, $disabled }) => ($disabled ? theme.colors.palette.neutral[50] : theme.colors.semantic.background.tertiary)};
  }
`;

const OptionLabel = styled.span`
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

const NoResults = styled.div`
  padding: ${({ theme }) => theme.spacing[5]};
  text-align: center;
  color: ${({ theme }) => theme.colors.palette.neutral[600]};
  font-family: ${({ theme }) => theme.fonts.primary};
  font-size: ${({ theme }) => theme.fontSizes[14]};
`;

const SelectAllItem = styled.div<{ $focused: boolean }>`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing[2]};
  padding: ${({ theme }) => `${theme.spacing[2]} ${theme.spacing[3]}`};
  cursor: pointer;
  background: ${({ theme, $focused }) =>
    $focused ? theme.colors.semantic.background.secondary : theme.colors.palette.neutral[50]};
  font-family: ${({ theme }) => theme.fonts.primary};
  font-size: ${({ theme }) => theme.fontSizes[14]};
  font-weight: ${({ theme }) => theme.fontWeights.medium};
  color: ${({ theme }) => theme.colors.palette.neutral[900]};
  border-bottom: ${({ theme }) => theme.borderWidth[1]} solid ${({ theme }) => theme.colors.palette.neutral[200]};
  transition: background 0.2s ease-in-out;

  &:hover {
    background: ${({ theme }) => theme.colors.semantic.background.secondary};
  }

  &:active {
    background: ${({ theme }) => theme.colors.semantic.background.tertiary};
  }
`;

const SearchInputWrapper = styled.div`
  padding: ${({ theme }) => theme.spacing[2]};
  border-bottom: ${({ theme }) => theme.borderWidth[1]} solid ${({ theme }) => theme.colors.palette.neutral[300]};
  background: ${({ theme }) => theme.colors.palette.neutral[50]};
  
  /* Ensure the input field inside doesn't overflow */
  & > div {
    width: 100%;
  }
`;

const LabelContainer = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing[1]};
  align-items: center;
  margin-bottom: ${({ theme }) => theme.spacing[1]};
`;

// Wrapper used when labelPosition='left' to lay label and input side-by-side
const LeftLabelWrapper = styled.div`
  display: flex;
  align-items: flex-start;
  gap: ${({ theme }) => theme.spacing[3]};
  width: 100%;
`;

// When label is on the left it doesn't need bottom margin, just right-side alignment
const LeftLabelContainer = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing[1]};
  align-items: center;
  padding-top: ${({ theme }) => theme.spacing[2]};
  flex-shrink: 0;
  white-space: nowrap;
`;

const Label = styled.label<{ $disabled?: boolean }>`
  font-family: ${({ theme }) => theme.fonts.primary};
  font-size: ${({ theme }) => theme.fontSizes[14]};
  font-weight: ${({ theme }) => theme.fontWeights.medium};
  color: ${({ theme, $disabled }) => ($disabled ? theme.colors.palette.neutral[400] : theme.colors.palette.neutral[900])};
`;

const InputFieldWrapper = styled.div`
  /* InputField component handles its own background */
`;

// ============================================================================
// CHIPS STYLED COMPONENTS
// ============================================================================

// Container for inline chips (inside input field)
const InlineChipsWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing[1]};
  flex: 1;
  flex-wrap: wrap; /* Allow chips to wrap to multiple lines */
  min-width: 0; /* Important for flex overflow */
  min-height: 1.5rem; /* Ensure minimum height for placeholder */
`;

// Container for below chips
const BelowChipsContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing[1]};
  padding: ${({ theme }) => theme.spacing[2]};
  border: ${({ theme }) => theme.borderWidth[1]} solid ${({ theme }) => theme.colors.palette.neutral[300]};
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  margin-top: ${({ theme }) => theme.spacing[1]};
  background: ${({ theme }) => theme.colors.palette.neutral[50]};
  max-height: 7.5rem; /* 120px - ~3 rows of chips */
  overflow-y: auto;
`;

// Standalone input wrapper for inline chips mode (matches InputWrapper but with correct background logic)
const InputWithChipsWrapper = styled.div<{ $disabled?: boolean; $error?: boolean; $isOpen?: boolean; $filled?: boolean; $size?: 'xsmall' | 'small' | 'default' | 'large' }>`
  display: flex;
  align-items: center;
  cursor: pointer;
  gap: ${({ theme }) => theme.spacing[1]};
  padding: ${({ theme }) => theme.spacing[2]};
  border-width: 1px;
  border-style: solid;
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  transition: all 0.2s ease-in-out;
  
  /* Dynamic height for wrapping chips */
  height: auto;
  min-height: 2.5rem; /* 40px minimum */
  
  /* Background: gray-50 when empty, white when filled */
  background-color: ${({ theme, $disabled, $filled }) => {
    if ($disabled) {
      return theme.colors.palette.neutral[100];
    }
    if ($filled) {
      return '#FFFFFF'; // white when filled
    }
    return theme.colors.palette.neutral[200]; // gray-200 when empty (neutral[50] is white)
  }};
  
  /* Border color for different states */
  border-color: ${({ theme, $error, $isOpen, $disabled }) => {
    if ($disabled) return theme.colors.palette.neutral[300];
    if ($error) return theme.colors.semantic.border.error;
    if ($isOpen) return theme.colors.semantic.focus.indicator;
    return theme.colors.palette.neutral[500];
  }};
  
  &:hover {
    border-color: ${({ theme, $disabled, $error }) => {
      if ($disabled) return theme.colors.palette.neutral[300];
      if ($error) return theme.colors.semantic.border.error;
      return theme.colors.semantic.focus.indicator;
    }};
  }
  
  &:focus-visible {
    border-color: ${({ theme }) => theme.colors.semantic.focus.indicator};
    outline: 2px solid ${({ theme }) => theme.colors.semantic.focus.indicator};
    outline-offset: 2px;
  }
  
  ${({ $disabled }) => $disabled && `
    cursor: not-allowed;
    opacity: 0.6;
  `}
`;

// "+N More" chip (non-removable)
const MoreChip = styled.div`
  display: inline-flex;
  align-items: center;
  padding: ${({ theme }) => `${theme.spacing[1]} ${theme.spacing[2]}`};
  background: ${({ theme }) => theme.colors.palette.neutral[200]};
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  font-size: ${({ theme }) => theme.fontSizes[12]};
  font-weight: ${({ theme }) => theme.fontWeights.medium};
  color: ${({ theme }) => theme.colors.palette.neutral[700]};
  white-space: nowrap;
  cursor: pointer;
  flex-shrink: 0;
  transition: background 0.2s ease-in-out;
  
  &:hover {
    background: ${({ theme }) => theme.colors.palette.neutral[300]};
  }

  &:focus-visible {
    outline: ${({ theme }) => theme.borderWidth[2]} solid ${({ theme }) => theme.colors.semantic.focus.indicator};
    outline-offset: ${({ theme }) => theme.borderWidth[1]};
  }
`;

// List of hidden selections shown in the "+N More" tooltip
const MoreTooltipList = styled.ul`
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing[1]};
  max-height: 12.5rem; /* 200px - scroll long lists */
  overflow-y: auto;
  overscroll-behavior: contain; /* don't scroll the page (and detach the tooltip) at list edges */
  word-break: break-word;
`;

// Option-like row inside the "+N More" tooltip
const MoreTooltipItem = styled.li`
  display: flex;
  align-items: flex-start;
  gap: ${({ theme }) => theme.spacing[2]};
  padding: ${({ theme }) => `${theme.spacing[1]} ${theme.spacing[2]}`};
  background: ${({ theme }) => theme.colors.palette.primary[50]};
  border: ${({ theme }) => theme.borderWidth[1]} solid ${({ theme }) => theme.colors.palette.neutral[200]};
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  color: ${({ theme }) => theme.colors.palette.neutral[900]};
  line-height: 1.35;

  /* Check icon aligned with the first text line */
  & > svg,
  & > span:first-child {
    flex-shrink: 0;
    margin-top: ${({ theme }) => theme.borderWidth[2]};
    color: ${({ theme }) => theme.colors.palette.primary[600]};
  }
`;

// Placeholder text for inline chips
const PlaceholderText = styled.span`
  color: ${({ theme }) => theme.colors.palette.neutral[600]};
  font-size: ${({ theme }) => theme.fontSizes[14]};
  font-family: ${({ theme }) => theme.fonts.primary};
  flex: 1; /* Take available space so icon stays on right */
`;

// Icon wrapper to keep icon on the right
const TrailingIconWrapper = styled.div`
  display: flex;
  align-items: center;
  flex-shrink: 0; /* Never shrink, always stay on right */
`;

// ============================================================================
// COMPONENT
// ============================================================================


export const Select = forwardRef<HTMLDivElement, SelectProps>((
  {
    as,
    label,
    showLabel = true,
    labelPosition = 'top',
    placeholder = 'Placeholder',
    options = [],
    value,
    onChange,
    multiple = false,
    searchable = false,
    showLeadingIcon = true,
    showTrailingIcon = true,
    required = false,
    disabled = false,
    error = false,
    isInvalid = false,
    isLoading = false,
    isEmpty = false,
    emptyMessage = 'No options available',
    helperText,
    helperTextState = 'default',
    size = 'default',
    className,
    style,
    labelClassName,
    dropdownClassName,
    optionClassName,
    helperTextClassName,
    showSelectionIndicator = true,
    onOpen,
    onClose,
    onAfterOpen,
    onAfterClose,
    onSearchChange,
    onSearchInput,
    onEnter,
    onEscape,
    // Performance props
    searchDebounceDelay = 300,
    enableVirtualization = false,
    itemHeight = 40,
    maxItemsBeforeWarning = 100,
    disablePerformanceWarnings = false,
    // Chips props
    showChips = false,
    chipsPosition = 'below',
    maxInlineChips = 0,
    chipsClassName,
    onChipRemove,
    onMoreChipsClick,
    chipSize = 'small',
    // Multi-select list enhancements
    showSelectAll = false,
    selectAllLabel = 'Select All',
    deselectAllLabel = 'Deselect All',
    sortSelectedFirst = false,
    ...restProps
  },
  ref
) => {
  useId();
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [focusedIndex, setFocusedIndex] = useState(-1);
  
  const [visibleInlineChips, setVisibleInlineChips] = useState<number>(maxInlineChips || 0);
  const [moreTooltipPos, setMoreTooltipPos] = useState<{ x: number; y: number } | null>(null);
  const moreTooltipHideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const moreTooltipRef = useRef<HTMLDivElement>(null);
  const cancelMoreTooltipHide = useCallback(() => {
    if (moreTooltipHideTimer.current) clearTimeout(moreTooltipHideTimer.current);
    moreTooltipHideTimer.current = null;
  }, []);
  useEffect(() => cancelMoreTooltipHide, [cancelMoreTooltipHide]);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // ============================================================================
  // VIEWPORT-AWARE POSITIONING (Fix 1 + Fix 2)
  // ============================================================================

  /** Maximum dropdown height by design — never exceed this */
  const DROPDOWN_MAX_HEIGHT = 300;
  /** Minimum useful height — if neither side has this much room, prefer below */
  const DROPDOWN_MIN_HEIGHT = 120;
  /** Gap between trigger edge and dropdown panel (pixels) */
  const DROPDOWN_GAP = 8;

  /** Element the portaled dropdown is anchored to (trigger + chips + helper text block) */
  const anchorRef = useRef<HTMLDivElement>(null);

  const [dropdownPosition, setDropdownPosition] = useState<{
    direction: 'below' | 'above';
    maxHeight: number;
    top: number;
    bottom: number;
    left: number;
    width: number;
  }>({ direction: 'below', maxHeight: DROPDOWN_MAX_HEIGHT, top: 0, bottom: 0, left: 0, width: 0 });

  /**
   * Measure available space above and below the trigger, pick the better side,
   * and cap the height so the dropdown never overflows the viewport.
   */
  const calculatePosition = useCallback(() => {
    if (!anchorRef.current) return;

    const rect = anchorRef.current.getBoundingClientRect();
    const viewportHeight = window.innerHeight;

    // Space available below the trigger (minus the gap + a small screen-edge margin)
    const spaceBelow = viewportHeight - rect.bottom - DROPDOWN_GAP - 8;
    // Space available above the trigger
    const spaceAbove = rect.top - DROPDOWN_GAP - 8;

    // Flip above when there is noticeably more room above AND below is cramped
    const shouldFlip = spaceBelow < DROPDOWN_MIN_HEIGHT && spaceAbove > spaceBelow;

    setDropdownPosition({
      direction: shouldFlip ? 'above' : 'below',
      maxHeight: Math.min(DROPDOWN_MAX_HEIGHT, Math.max(DROPDOWN_MIN_HEIGHT, shouldFlip ? spaceAbove : spaceBelow)),
      top: rect.bottom,
      bottom: viewportHeight - rect.top,
      left: rect.left,
      width: rect.width,
    });
  }, []);

  // Keep the fixed-position dropdown attached to the trigger while open:
  // window resize, any ancestor scroll, and trigger size changes (e.g. chips wrapping)
  useEffect(() => {
    if (!isOpen) return;
    const handleScroll = (e: Event) => {
      if (dropdownRef.current?.contains(e.target as Node)) return;
      calculatePosition();
    };
    window.addEventListener('resize', calculatePosition);
    window.addEventListener('scroll', handleScroll, true);
    const resizeObserver = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(calculatePosition) : null;
    if (anchorRef.current) resizeObserver?.observe(anchorRef.current);
    return () => {
      window.removeEventListener('resize', calculatePosition);
      window.removeEventListener('scroll', handleScroll, true);
      resizeObserver?.disconnect();
    };
  }, [isOpen, calculatePosition]);

  // Determine actual error state
  const hasError = error || isInvalid;
  
  // Polymorphic component
  const Container = as || 'div';

  // ============================================================================
  // PERFORMANCE: MEMOIZATION
  // ============================================================================
  
  // Memoize display value calculation
  const displayValue = useMemo(() => {
    if (!value) return '';
    
    if (multiple && Array.isArray(value)) {
      if (value.length === 0) return '';
      if (value.length === 1) {
        const option = options.find(opt => opt.value === value[0]);
        return option?.label || '';
      }
      return `${value.length} selected`;
    }
    
    const option = options.find(opt => opt.value === value);
    return option?.label || '';
  }, [value, options, multiple]);

  // Memoize filtered options (expensive operation for large lists)
  const filteredOptions = useMemo(() => {
    let result = options;

    // Filter by search query
    if (searchable && searchQuery) {
      const lowerQuery = searchQuery.toLowerCase();
      result = result.filter(opt => opt.label.toLowerCase().includes(lowerQuery));
    }

    // Sort selected items to the top (multi-select only)
    if (sortSelectedFirst && multiple && Array.isArray(value) && value.length > 0) {
      const selectedSet = new Set(value);
      result = [
        ...result.filter(opt => selectedSet.has(opt.value)),
        ...result.filter(opt => !selectedSet.has(opt.value)),
      ];
    }

    return result;
  }, [options, searchQuery, searchable, sortSelectedFirst, multiple, value]);

  // Memoize selection handler
  const handleSelect = useCallback((optionValue: string) => {
    if (disabled) return;

    if (multiple) {
      const currentValues = Array.isArray(value) ? value : [];
      const newValues = currentValues.includes(optionValue)
        ? currentValues.filter(v => v !== optionValue)
        : [...currentValues, optionValue];
      onChange?.(newValues);
    } else {
      onChange?.(optionValue);
      setIsOpen(false);
      setSearchQuery('');
    }
  }, [disabled, multiple, value, onChange]);

  // Memoize selection check
  const isSelected = useCallback((optionValue: string) => {
    if (multiple && Array.isArray(value)) {
      return value.includes(optionValue);
    }
    return value === optionValue;
  }, [value, multiple]);

  // Derived: whether all non-disabled options are selected
  const isAllSelected = useMemo(() => {
    if (!multiple || !Array.isArray(value)) return false;
    const enabledOptions = filteredOptions.filter(opt => !opt.disabled);
    return enabledOptions.length > 0 && enabledOptions.every(opt => value.includes(opt.value));
  }, [multiple, value, filteredOptions]);

  // Derived: whether some (but not all) options are selected
  const isSomeSelected = useMemo(() => {
    if (!multiple || !Array.isArray(value)) return false;
    return !isAllSelected && filteredOptions.some(opt => value.includes(opt.value));
  }, [multiple, value, filteredOptions, isAllSelected]);

  // Handle Select All toggle
  const handleSelectAll = useCallback(() => {
    if (!multiple) return;
    const currentValues = Array.isArray(value) ? value : [];
    if (isAllSelected) {
      // Deselect all filtered (enabled) options
      const enabledValues = new Set(filteredOptions.filter(opt => !opt.disabled).map(opt => opt.value));
      onChange?.(currentValues.filter(v => !enabledValues.has(v)));
    } else {
      // Select all filtered (enabled) options not yet selected
      const toAdd = filteredOptions.filter(opt => !opt.disabled && !currentValues.includes(opt.value)).map(opt => opt.value);
      onChange?.([...currentValues, ...toAdd]);
    }
  }, [multiple, value, filteredOptions, isAllSelected, onChange]);

  // Handle dropdown open/close with callbacks
  const handleOpen = () => {
    if (disabled || isLoading) return;
    // Calculate viewport-aware position BEFORE opening so the first render
    // already uses the correct direction and max-height (Fix 1 + Fix 2).
    calculatePosition();
    setIsOpen(true);
    onOpen?.();
    
    // Fire onAfterOpen after animation (200ms)
    setTimeout(() => {
      onAfterOpen?.();
    }, 200);
  };
  
  const handleClose = () => {
    setIsOpen(false);
    setSearchQuery('');
    setFocusedIndex(-1);
    onClose?.();
    
    // Fire onAfterClose after animation (200ms)
    setTimeout(() => {
      onAfterClose?.();
    }, 200);
  };
  
  // ============================================================================
  // PERFORMANCE: DEBOUNCED SEARCH
  // ============================================================================
  
  // Debounced search callback
  const debouncedSearchChange = useMemo(
    () => debounce((query: string) => {
      onSearchChange?.(query);
    }, searchDebounceDelay),
    [onSearchChange, searchDebounceDelay]
  );
  
  // Cleanup debounced function on unmount
  useEffect(() => {
    return () => {
      debouncedSearchChange.cancel();
    };
  }, [debouncedSearchChange]);
  
  // Handle search change
  const handleSearchChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);           // Update UI immediately
    onSearchInput?.(query);          // Immediate callback
    debouncedSearchChange(query);    // Debounced callback
  }, [onSearchInput, debouncedSearchChange]);
  
  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return;
    
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleClose();
        onEscape?.(e as any);
      } else if (e.key === 'Enter') {
        if (focusedIndex >= 0 && focusedIndex < filteredOptions.length) {
          const option = filteredOptions[focusedIndex];
          if (!option.disabled) {
            handleSelect(option.value);
          }
        }
        onEnter?.(e as any);
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setFocusedIndex(prev => 
          prev < filteredOptions.length - 1 ? prev + 1 : prev
        );
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setFocusedIndex(prev => (prev > 0 ? prev - 1 : 0));
      }
    };
    
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, focusedIndex, filteredOptions]);
  
  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      const insideTrigger = wrapperRef.current?.contains(target) || anchorRef.current?.contains(target);
      if (!insideTrigger && !dropdownRef.current?.contains(target)) {
        handleClose();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);
  
  // ============================================================================
  // PERFORMANCE: WARNINGS
  // ============================================================================
  
  useEffect(() => {
    // @ts-ignore - process.env is available in build environment
    if (process.env.NODE_ENV === 'development' && !disablePerformanceWarnings) {
      // Warn about large datasets without virtualization
      if (options.length > maxItemsBeforeWarning && !enableVirtualization) {
        console.warn(
          `⚠️ Performance Warning: Select component has ${options.length} options.\n` +
          `Consider enabling virtualization for better performance:\n` +
          `<Select enableVirtualization={true} itemHeight={40} />\n` +
          `Note: Requires 'react-window' to be installed: npm install react-window`
        );
      }
      
      // Warn about searchable without debouncing
      if (searchable && searchDebounceDelay === 0) {
        console.warn(
          `⚠️ Performance Warning: Searchable Select should use debouncing.\n` +
          `Add searchDebounceDelay prop (default: 300ms):\n` +
          `<Select searchable searchDebounceDelay={300} />`
        );
      }
      
      // Warn if virtualization enabled but react-window not installed
      if (enableVirtualization && !FixedSizeList) {
        console.error(
          `❌ Error: Virtual scrolling enabled but 'react-window' is not installed.\n` +
          `Install it with: npm install react-window\n` +
          `Falling back to non-virtualized rendering.`
        );
      }
    }
  }, [options.length, enableVirtualization, searchable, searchDebounceDelay, maxItemsBeforeWarning, disablePerformanceWarnings]);
  
  // ============================================================================
  // CHIPS: INLINE OVERFLOW CALCULATION
  // ============================================================================
  
  // Set visible chips based on manual limit only
  useEffect(() => {
    if (!showChips || chipsPosition !== 'inline' || !multiple || !Array.isArray(value)) {
      return;
    }
    
    // Reset if no chips
    if (value.length === 0) {
      setVisibleInlineChips(0);
      return;
    }
    
    // Manual limit mode (required for inline chips)
    if (maxInlineChips > 0) {
      setVisibleInlineChips(Math.min(maxInlineChips, value.length));
    } else {
      // No limit specified - show all chips
      setVisibleInlineChips(value.length);
    }
  }, [value, showChips, chipsPosition, maxInlineChips, multiple, isOpen]);
  
  // ============================================================================
  // CHIPS: RENDER FUNCTIONS
  // ============================================================================
  
  // Render a single chip
  const renderChip = useCallback((selectedValue: string) => {
    const option = options.find(opt => opt.value === selectedValue);
    if (!option) return null;
    
    return (
      <Chip
        key={selectedValue}
        label={option.label}
        title={option.label}
        size={chipSize}
        variant="filled"
        type="default"
        trailingIcon={<Icon name="Close" size="small" />}
        onTrailingIconClick={(e) => {
          e.stopPropagation();
          const newValues = (value as string[]).filter(v => v !== selectedValue);
          onChange?.(newValues);
          onChipRemove?.(selectedValue);
        }}
      />
    );
  }, [options, value, onChange, onChipRemove, chipSize]);
  
  // Render inline chips (wrapping or with manual limit)
  const renderInlineChips = useCallback(() => {
    if (!multiple || !Array.isArray(value) || value.length === 0) {
      return <PlaceholderText>{placeholder}</PlaceholderText>;
    }
    
    // If maxInlineChips is set, show limited chips with "+N More"
    if (maxInlineChips > 0 && visibleInlineChips < value.length) {
      const visibleChips = value.slice(0, visibleInlineChips);
      const hiddenLabels = value
        .slice(visibleInlineChips)
        .map((val) => options.find((opt) => opt.value === val)?.label ?? val);
      const hiddenCount = hiddenLabels.length;

      // Anchor the tooltip directly below the chip (arrow touching it), aligned with the chip center
      const showMoreTooltip = (e: React.SyntheticEvent<HTMLElement>) => {
        cancelMoreTooltipHide();
        const rect = e.currentTarget.getBoundingClientRect();
        setMoreTooltipPos({ x: rect.left + rect.width / 2 - 18, y: rect.bottom + 6 });
      };
      const hideMoreTooltip = () => {
        cancelMoreTooltipHide();
        setMoreTooltipPos(null);
      };
      // Delay hiding so the pointer can move from the chip into the tooltip (to select/copy text)
      // Stay open while the pointer or focus is inside the tooltip (scrolling, selecting, scrollbar drag)
      const scheduleMoreTooltipHide = () => {
        cancelMoreTooltipHide();
        moreTooltipHideTimer.current = setTimeout(() => {
          const el = moreTooltipRef.current;
          if (el && (el.matches(':hover') || el.contains(document.activeElement))) return;
          setMoreTooltipPos(null);
        }, 200);
      };
      // Keep clicks/selection inside the portaled tooltip from bubbling to the trigger
      const stopTooltipEvent = (e: React.SyntheticEvent) => e.stopPropagation();

      return (
        <InlineChipsWrapper>
          {visibleChips.map((val) => renderChip(val))}
          <MoreChip
            onClick={(e) => {
              e.stopPropagation();
              hideMoreTooltip();
              onMoreChipsClick?.();
            }}
            onMouseEnter={showMoreTooltip}
            onMouseLeave={scheduleMoreTooltipHide}
            onFocus={showMoreTooltip}
            onBlur={scheduleMoreTooltipHide}
            role="button"
            tabIndex={disabled ? -1 : 0}
            aria-label={`${hiddenCount} more items selected: ${hiddenLabels.join(', ')}`}
          >
            +{hiddenCount} More
          </MoreChip>
          <Tooltip
            ref={moreTooltipRef}
            visible={!!moreTooltipPos}
            x={moreTooltipPos?.x}
            y={moreTooltipPos?.y}
            variant="pointer"
            pointerPosition="top"
            heading={`${hiddenCount} more selected`}
            customDescription={
              <MoreTooltipList>
                {hiddenLabels.map((lbl, i) => (
                  <MoreTooltipItem key={`${lbl}-${i}`}>
                    <Icon name="Check" size="small" />
                    <Typography variant="caption" weight="medium" style={{ lineHeight: 'inherit', color: 'inherit' }}>
                      {lbl}
                    </Typography>
                  </MoreTooltipItem>
                ))}
              </MoreTooltipList>
            }
            onMouseEnter={cancelMoreTooltipHide}
            onMouseLeave={scheduleMoreTooltipHide}
            onBlur={scheduleMoreTooltipHide}
            onWheel={stopTooltipEvent}
            onEscape={hideMoreTooltip}
            onClick={stopTooltipEvent}
            onMouseDown={stopTooltipEvent}
            style={{ userSelect: 'text', cursor: 'text' }}
          />
        </InlineChipsWrapper>
      );
    }
    
    // Otherwise, show all chips with wrapping
    return (
      <InlineChipsWrapper>
        {value.map((val) => renderChip(val))}
      </InlineChipsWrapper>
    );
  }, [multiple, value, options, placeholder, visibleInlineChips, maxInlineChips, renderChip, onMoreChipsClick, moreTooltipPos, disabled, cancelMoreTooltipHide]);
  
  // Render below chips (all visible, wrapping)
  const renderBelowChips = useCallback(() => {
    if (!multiple || !Array.isArray(value) || value.length === 0) {
      return null;
    }
    
    return (
      <BelowChipsContainer className={chipsClassName}>
        {value.map((val) => renderChip(val))}
      </BelowChipsContainer>
    );
  }, [multiple, value, chipsClassName, renderChip]);
  
  // Show loading state
  if (isLoading) {
    return (
      <SelectWrapper as={Container} ref={ref || wrapperRef} className={className} style={style} {...restProps}>
        {showLabel && label && (
          <LabelContainer>
            <Label $disabled={true} className={labelClassName}>{label}</Label>
            {required && <FieldImportance variant="asterisk" style="normal" />}
          </LabelContainer>
        )}
        <div>
          <InputField
            value="Loading..."
            placeholder={placeholder}
            disabled={true}
            size={size}
            fullWidth={true}
            trailingIcon={
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeDasharray="9.42 9.42">
                  <animateTransform
                    attributeName="transform"
                    type="rotate"
                    from="0 8 8"
                    to="360 8 8"
                    dur="1s"
                    repeatCount="indefinite"
                  />
                </circle>
              </svg>
            }
            readOnly
          />
        </div>
        {helperText && (
          <div style={{ marginTop: '4px' }}>
            <HelpingText
              text={helperText}
              state="default"
              showIcon={true}
              size="default"
              className={helperTextClassName}
            />
          </div>
        )}
      </SelectWrapper>
    );
  }
  
  // Show empty state
  if (isEmpty) {
    return (
      <SelectWrapper as={Container} ref={ref || wrapperRef} className={className} style={style} {...restProps}>
        {showLabel && label && (
          <LabelContainer>
            <Label $disabled={true} className={labelClassName}>{label}</Label>
            {required && <FieldImportance variant="asterisk" style="normal" />}
          </LabelContainer>
        )}
        <div>
          <InputField
            value=""
            placeholder={emptyMessage}
            disabled={true}
            size={size}
            fullWidth={true}
            readOnly
          />
        </div>
        {helperText && (
          <div style={{ marginTop: '4px' }}>
            <HelpingText
              text={emptyMessage}
              state="default"
              showIcon={true}
              size="default"
              className={helperTextClassName}
            />
          </div>
        )}
      </SelectWrapper>
    );
  }

  // Render dropdown at document body level so it never grows/clips parent containers
  const renderInPortal = (node: React.ReactNode) =>
    typeof document !== 'undefined' ? createPortal(node, document.body) : node;

  // The trigger + dropdown + chips + helper text block (shared between top and left layouts)
  const inputBlock = (
    <>
      {/* Input Field (acts as trigger) */}
      {showChips && chipsPosition === 'inline' && multiple ? (
        // Inline chips mode - custom input with chips inside
        (() => {
          const filled = !!(Array.isArray(value) && value.length > 0);
          return (
            <InputWithChipsWrapper
              onClick={() => !disabled && (isOpen ? handleClose() : handleOpen())}
              $disabled={disabled}
              $error={hasError}
              $isOpen={isOpen}
              $filled={filled}
              $size={size}
              role="button"
              aria-haspopup="listbox"
              aria-expanded={isOpen}
              tabIndex={disabled ? -1 : 0}
            >
              {renderInlineChips()}
              {showTrailingIcon && (
                <TrailingIconWrapper>
                  <Icon name={isOpen ? 'ExpandLess' : 'ExpandMore'} size="small" />
                </TrailingIconWrapper>
              )}
            </InputWithChipsWrapper>
          );
        })()
      ) : (
        // Regular input field mode
        <InputFieldWrapper>
          <div onClick={() => !disabled && (isOpen ? handleClose() : handleOpen())}>
            <InputField
              value={displayValue}
              placeholder={placeholder}
              disabled={disabled}
              error={hasError}
              size={size}
              fullWidth={true}
              leadingIcon={showLeadingIcon ? <Icon name="Search" size="small" /> : undefined}
              trailingIcon={
                showTrailingIcon ? (
                  <Icon name={isOpen ? 'ExpandLess' : 'ExpandMore'} size="small" />
                ) : undefined
              }
              onKeyDown={(e) => e.preventDefault()}
              onFocus={(e) => e.target.blur()}
              style={{ cursor: disabled ? 'not-allowed' : 'pointer' }}
              readOnly
            />
          </div>
        </InputFieldWrapper>
      )}

      {/* Dropdown Options */}
      {renderInPortal(
      <DropdownContainer
        ref={dropdownRef}
        $isOpen={isOpen && !disabled}
        $direction={dropdownPosition.direction}
        $maxHeight={dropdownPosition.maxHeight}
        $top={dropdownPosition.top}
        $bottom={dropdownPosition.bottom}
        $left={dropdownPosition.left}
        $width={dropdownPosition.width}
        className={dropdownClassName}
        role="listbox"
        aria-label={label || 'Select options'}
      >
        {searchable && (
          <SearchInputWrapper>
            <InputField
              value={searchQuery}
              onChange={handleSearchChange}
              placeholder="Search..."
              size="small"
              fullWidth={true}
              leadingIcon={<Icon name="Search" size="small" />}
              autoFocus
              aria-label="Search options"
            />
          </SearchInputWrapper>
        )}

        {/* Select All row (multi-select only) */}
        {showSelectAll && multiple && filteredOptions.length > 0 && (
          <SelectAllItem
            $focused={false}
            onClick={handleSelectAll}
            role="option"
            aria-selected={isAllSelected}
          >
            {showSelectionIndicator && (
              <Checkbox
                checked={isAllSelected}
                indeterminate={isSomeSelected}
                size="default"
                onChange={() => {}}
              />
            )}
            <span>{isAllSelected ? deselectAllLabel : selectAllLabel}</span>
          </SelectAllItem>
        )}

        {filteredOptions.length === 0 ? (
          <NoResults>No options found</NoResults>
        ) : enableVirtualization && FixedSizeList ? (
          // ============================================================================
          // PERFORMANCE: VIRTUAL SCROLLING
          // ============================================================================
          <FixedSizeList
            height={Math.min(dropdownPosition.maxHeight, filteredOptions.length * itemHeight)}
            itemCount={filteredOptions.length}
            itemSize={itemHeight}
            width="100%"
          >
            {({ index, style }: { index: number; style: React.CSSProperties }) => {
              const option = filteredOptions[index];
              return (
                <OptionItem
                  key={option.value}
                  style={style}
                  $selected={isSelected(option.value)}
                  $disabled={!!option.disabled}
                  $focused={index === focusedIndex}
                  onClick={() => !option.disabled && handleSelect(option.value)}
                  className={optionClassName}
                  role="option"
                  aria-selected={isSelected(option.value)}
                  aria-disabled={option.disabled}
                >
                  {showSelectionIndicator && (
                    multiple ? (
                      <Checkbox
                        checked={isSelected(option.value)}
                        disabled={option.disabled}
                        size="default"
                        onChange={() => {}}
                      />
                    ) : (
                      <RadioButton
                        checked={isSelected(option.value)}
                        disabled={option.disabled}
                        size="default"
                        onChange={() => {}}
                      />
                    )
                  )}
                  <OptionLabel title={option.label}>{option.label}</OptionLabel>
                </OptionItem>
              );
            }}
          </FixedSizeList>
        ) : (
          // Non-virtualized rendering (default)
          filteredOptions.map((option, index) => (
            <OptionItem
              key={option.value}
              $selected={isSelected(option.value)}
              $disabled={!!option.disabled}
              $focused={index === focusedIndex}
              onClick={() => !option.disabled && handleSelect(option.value)}
              className={optionClassName}
              role="option"
              aria-selected={isSelected(option.value)}
              aria-disabled={option.disabled}
            >
              {showSelectionIndicator && (
                multiple ? (
                  <Checkbox
                    checked={isSelected(option.value)}
                    disabled={option.disabled}
                    size="default"
                    onChange={() => {}}
                  />
                ) : (
                  <RadioButton
                    checked={isSelected(option.value)}
                    disabled={option.disabled}
                    size="default"
                    onChange={() => {}}
                  />
                )
              )}
              <OptionLabel title={option.label}>{option.label}</OptionLabel>
            </OptionItem>
          ))
        )}
      </DropdownContainer>
      )}

      {/* Below Chips (if enabled) */}
      {showChips && chipsPosition === 'below' && renderBelowChips()}

      {/* Helper Text */}
      {helperText && (
        <div style={{ marginTop: '4px' }}>
          <HelpingText
            text={helperText}
            state={hasError ? 'error' : helperTextState}
            showIcon={true}
            size="default"
            className={helperTextClassName}
          />
        </div>
      )}
    </>
  );

  return (
    <SelectWrapper as={Container} ref={ref || wrapperRef} className={className} style={style} {...restProps}>
      {labelPosition === 'left' ? (
        // Left layout: label sits inline to the left of the input
        <LeftLabelWrapper>
          {showLabel && label && (
            <LeftLabelContainer>
              <Label $disabled={disabled} className={labelClassName}>{label}</Label>
              {required && <FieldImportance variant="asterisk" style="normal" />}
            </LeftLabelContainer>
          )}
          <div ref={anchorRef} style={{ flex: 1, minWidth: 0, position: 'relative' }}>
            {inputBlock}
          </div>
        </LeftLabelWrapper>
      ) : (
        // Top layout (default): label sits above the input
        <>
          {showLabel && label && (
            <LabelContainer>
              <Label $disabled={disabled} className={labelClassName}>{label}</Label>
              {required && <FieldImportance variant="asterisk" style="normal" />}
            </LabelContainer>
          )}
          <div ref={anchorRef}>{inputBlock}</div>
        </>
      )}
    </SelectWrapper>
  );
});

Select.displayName = 'Select';
