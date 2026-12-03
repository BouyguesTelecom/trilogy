import {
  forwardRef,
  useMemo,
  type CSSProperties,
  type ForwardRefExoticComponent,
  type KeyboardEvent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { clsx } from "@/utils/clsx"

import { useHashClass } from "@/hooks/useHashClass.web"

import type { SegmentedControlProps } from "./segmentedControl.types"
import {
  SegmentedControlContext,
  type SegmentedControlState,
} from "./segmentedControlContext"
import { getSegmentedControlEntries, getTabStop } from "./segmentedControlItems"
import { useSegmentedControlValue } from "./useSegmentedControlValue"

type Props = PropsWithChildren<SegmentedControlProps>

const KEY_STEPS: Record<string, number> = {
  ArrowRight: 1,
  ArrowDown: 1,
  ArrowLeft: -1,
  ArrowUp: -1,
}

/**
 * SegmentedControl is a group of exclusive options. The selected item is highlighted by a marker that slides to it. Compose it with `SegmentedControlItem` placed directly inside it.
 * @param children {ReactNode} `SegmentedControlItem` children
 * @param value {string} Controls the selected item, by its value
 * @param defaultValue {string} Initially selected item when uncontrolled
 * @param onValueChange {(value: string, event: InteractionEvent) => void} Reports the chosen item and the event that chose it
 * @param disabled {boolean} Turns every item off; defaults to false
 * @param accessibilityLabel {string} Accessible name of the group
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const SegmentedControl: ForwardRefExoticComponent<
  Props & RefAttributes<HTMLDivElement>
> = forwardRef<HTMLDivElement, Props>(
  (
    {
      value,
      defaultValue,
      onValueChange,
      disabled = false,
      accessibilityLabel,
      id,
      testId,
      className,
      style,
      children,
    },
    ref
  ) => {
    const { value: current, select } = useSegmentedControlValue({
      value,
      defaultValue,
      onValueChange,
    })
    const entries = useMemo(
      () => getSegmentedControlEntries(children, disabled),
      [children, disabled]
    )
    const state = useMemo<SegmentedControlState>(
      () => ({
        value: current,
        disabled,
        tabStop: getTabStop(entries, current),
        select,
      }),
      [current, disabled, entries, select]
    )
    const selectedIndex = entries.findIndex((entry) => entry.value === current)
    const selectedDisabled = entries[selectedIndex]?.disabled ?? false

    const classes = useHashClass(clsx("segmented-control", className))
    const indicatorClass = useHashClass("segmented-control-indicator")

    const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
      const enabled = entries.filter((entry) => !entry.disabled)
      if (enabled.length === 0) return
      const nodes = Array.from(
        event.currentTarget.querySelectorAll<HTMLElement>(
          '[role="radio"]:not(:disabled)'
        )
      )
      const from = nodes.indexOf(
        (event.target as HTMLElement).closest<HTMLElement>(
          '[role="radio"]'
        ) as HTMLElement
      )
      if (from < 0) return
      let next: number
      if (event.key === "Home") next = 0
      else if (event.key === "End") next = enabled.length - 1
      else if (event.key in KEY_STEPS)
        next = (from + KEY_STEPS[event.key] + enabled.length) % enabled.length
      else return
      event.preventDefault()
      nodes[next]?.focus()
      select(enabled[next].value, event)
    }

    return (
      <SegmentedControlContext.Provider value={state}>
        <div
          ref={ref}
          id={id}
          data-testid={testId}
          className={classes}
          style={
            {
              "--segmented-control-count": entries.length,
              "--segmented-control-index": Math.max(selectedIndex, 0),
              ...(style as CSSProperties),
            } as unknown as CSSProperties
          }
          role="radiogroup"
          aria-label={accessibilityLabel}
          aria-disabled={disabled || undefined}
          onKeyDown={handleKeyDown}
        >
          {selectedIndex >= 0 && (
            <span
              className={indicatorClass}
              data-disabled={selectedDisabled || undefined}
              aria-hidden="true"
            />
          )}
          {children}
        </div>
      </SegmentedControlContext.Provider>
    )
  }
)
SegmentedControl.displayName = "SegmentedControl"
