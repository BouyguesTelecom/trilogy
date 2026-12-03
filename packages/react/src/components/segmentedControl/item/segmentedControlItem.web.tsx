import {
  forwardRef,
  type CSSProperties,
  type ForwardRefExoticComponent,
  type MouseEvent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { clsx } from "@/utils/clsx"

import { useHashClass } from "@/hooks/useHashClass.web"

import { useSegmentedControl } from "../segmentedControlContext"
import type { SegmentedControlItemProps } from "./segmentedControlItem.types"

export type SegmentedControlItemRef = HTMLButtonElement
type Props = PropsWithChildren<SegmentedControlItemProps>

/**
 * SegmentedControlItem is one option of a segmented control. It is selected by a click or a key press and highlighted by the marker of the control.
 * @param value {string} Identifies the item
 * @param children {ReactNode} Item content, usually a text
 * @param disabled {boolean} Prevents the item from being selected; defaults to false
 * @param accessibilityLabel {string} Accessible name when the content is not a text
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const SegmentedControlItem: ForwardRefExoticComponent<
  Props & RefAttributes<SegmentedControlItemRef>
> = forwardRef<SegmentedControlItemRef, Props>(
  (
    {
      value,
      disabled,
      accessibilityLabel,
      id,
      testId,
      className,
      style,
      children,
    },
    ref
  ) => {
    const control = useSegmentedControl()
    const checked = control.value === value
    const off = control.disabled || !!disabled
    const classes = useHashClass(clsx("segmented-control-item", className))

    return (
      <button
        ref={ref}
        id={id}
        data-testid={testId}
        className={classes}
        style={style as CSSProperties}
        type="button"
        role="radio"
        aria-checked={checked}
        aria-label={accessibilityLabel}
        disabled={off}
        tabIndex={control.tabStop === value ? 0 : -1}
        onClick={(event: MouseEvent<HTMLButtonElement>) =>
          control.select(value, event)
        }
      >
        {children}
      </button>
    )
  }
)
SegmentedControlItem.displayName = "SegmentedControlItem"
