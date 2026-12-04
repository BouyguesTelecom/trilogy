import {
  forwardRef,
  useContext,
  type ForwardRefExoticComponent,
  type RefAttributes,
} from "react"

import {
  ProgressBar,
  type ProgressBarNativeRef,
} from "../../progressBar/progressBar.native"
import { InputSecurityContext } from "../security/inputSecurityContext"
import type { InputProgressBarProps } from "./inputProgressBar.types"
import { getInputProgressBarColor } from "./inputProgressBarColor"

export type InputProgressBarNativeRef = ProgressBarNativeRef

/**
 * InputProgressBar shows how many requirements of an input are satisfied. It is a `ProgressBar` whose color follows the progress: error, then warning, then success.
 * @param value {number} Number of satisfied requirements; defaults to the number of `valid` rules of the surrounding `InputSecurity`, otherwise `0`
 * @param max {number} Total number of requirements; defaults to the number of rules of the surrounding `InputSecurity`, otherwise `100`
 * @param accessibilityLabel {string} Accessible name of the progress bar, for example "Password strength"
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * None.
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const InputProgressBar: ForwardRefExoticComponent<
  InputProgressBarProps & RefAttributes<InputProgressBarNativeRef>
> = forwardRef<InputProgressBarNativeRef, InputProgressBarProps>(
  ({ value, max, ...props }, ref) => {
    const security = useContext(InputSecurityContext)
    const current = value ?? security?.completed ?? 0
    const total = max ?? (security && security.total > 0 ? security.total : 100)
    return (
      <ProgressBar
        ref={ref}
        value={current}
        max={total}
        color={getInputProgressBarColor(current, total)}
        {...props}
      />
    )
  }
)
InputProgressBar.displayName = "InputProgressBar"
