import {
  forwardRef,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { StyleSheet, View, type StyleProp, type ViewStyle } from "react-native"

import { useTrilogyContext } from "@/hooks/useTrilogyContext.native"

import { useProgressBar } from "../progressBarContext"
import { themedStyles } from "./progressBarMarks.styles.native"
import type { ProgressBarMarksProps } from "./progressBarMarks.types"

export type ProgressBarMarksNativeRef = ComponentRef<typeof View>
type Props = PropsWithChildren<ProgressBarMarksProps>

const styles = StyleSheet.create({ view: { width: "100%" } })

/**
 * ProgressBarMarks is the row below the track of a progress bar. It holds `ProgressBarMark` children and is hidden from assistive technologies.
 * @param children {ReactNode} `ProgressBarMark` children
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * None.
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const ProgressBarMarks: ForwardRefExoticComponent<
  Props & RefAttributes<ProgressBarMarksNativeRef>
> = forwardRef<ProgressBarMarksNativeRef, Props>(
  ({ id, testId, style, children }, ref) => {
    useProgressBar()
    const { mode } = useTrilogyContext()
    return (
      <View
        ref={ref}
        nativeID={id}
        testID={testId}
        style={[
          styles.view,
          themedStyles.default[mode].view,
          style as StyleProp<ViewStyle>,
        ]}
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
      >
        {children}
      </View>
    )
  }
)
ProgressBarMarks.displayName = "ProgressBarMarks"
