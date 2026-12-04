import {
  forwardRef,
  useMemo,
  type CSSProperties,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { clsx } from "@/utils/clsx"

import { useHashClass } from "@/hooks/useHashClass.web"

import type { InputSecurityProps } from "./inputSecurity.types"
import { InputSecurityContext } from "./inputSecurityContext"
import { getInputSecurityProgress } from "./inputSecurityProgress"

export type InputSecurityRef = HTMLDivElement
type Props = PropsWithChildren<InputSecurityProps>

/**
 * InputSecurity wraps the requirements of an input. The `InputProgressBar` inside it follows the `valid` rules of the `InputRules` inside it, with no value to compute.
 * @param children {ReactNode} An `InputProgressBar` and an `InputRules`, placed directly inside
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const InputSecurity: ForwardRefExoticComponent<
  Props & RefAttributes<InputSecurityRef>
> = forwardRef<InputSecurityRef, Props>(
  ({ children, id, testId, className, style }, ref) => {
    const progress = useMemo(
      () => getInputSecurityProgress(children),
      [children]
    )
    const classes = useHashClass(clsx("input-security", className))
    return (
      <InputSecurityContext.Provider value={progress}>
        <div
          ref={ref}
          id={id}
          data-testid={testId}
          className={classes}
          style={style as CSSProperties}
        >
          {children}
        </div>
      </InputSecurityContext.Provider>
    )
  }
)
InputSecurity.displayName = "InputSecurity"
