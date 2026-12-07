import {
  forwardRef,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type RefAttributes,
} from "react"
import { Circle } from "react-native-svg"

import { useTrilogyContext } from "@/hooks/useTrilogyContext.native"

import {
  useProgressCircle,
  useProgressCircleItem,
} from "../progressCircleContext"
import { themedStyles } from "./progressCircleItem.styles.native"
import type { ProgressCircleItemProps } from "./progressCircleItem.types"

export type ProgressCircleItemNativeRef = ComponentRef<typeof Circle>

/**
 * ProgressCircleItem is one arc of a progress circle; several items stack clockwise from the top in the order they are written.
 * @param value {number} Size of the arc on the scale of the circle
 * @param color {TextColor | `${TextColor}`} Arc color; defaults to a color by position
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * - -------------------------- WEB PROPERTIES -------------------------------
 * None.
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const ProgressCircleItem: ForwardRefExoticComponent<
  ProgressCircleItemProps & RefAttributes<ProgressCircleItemNativeRef>
> = forwardRef<ProgressCircleItemNativeRef, ProgressCircleItemProps>(
  ({ id, testId }, ref) => {
    const { diameter, stroke, radius, circumference } = useProgressCircle()
    const { ratio, start, color } = useProgressCircleItem()
    const { mode } = useTrilogyContext()
    return (
      <Circle
        ref={ref}
        id={id}
        testID={testId}
        cx={diameter / 2}
        cy={diameter / 2}
        r={radius}
        stroke={
          themedStyles.default[mode][
            color as keyof (typeof themedStyles.default)[typeof mode]
          ].color as string
        }
        strokeWidth={stroke}
        fill="none"
        strokeDasharray={[ratio * circumference, circumference]}
        strokeDashoffset={-start * circumference}
      />
    )
  }
)
ProgressCircleItem.displayName = "ProgressCircleItem"
