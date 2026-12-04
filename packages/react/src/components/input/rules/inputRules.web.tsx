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

import type { InputRulesProps } from "./inputRules.types"
import { InputRulesContext } from "./inputRulesContext"

export type InputRulesRef = HTMLUListElement
type Props = PropsWithChildren<InputRulesProps>

/**
 * InputRules lists the requirements of an input, one `InputRule` each.
 * @param children {ReactNode} `InputRule` children
 * @param validIcon {ReactNode} Icon of every `valid` rule, replacing the check mark; an `InputRule` can set its own
 * @param invalidIcon {ReactNode} Icon of every rule that is not `valid`, replacing the cross; an `InputRule` can set its own
 * @param accessibilityLabel {string} Accessible name of the list, for example "Password requirements"
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const InputRules: ForwardRefExoticComponent<
  Props & RefAttributes<InputRulesRef>
> = forwardRef<InputRulesRef, Props>(
  (
    {
      children,
      validIcon,
      invalidIcon,
      accessibilityLabel,
      id,
      testId,
      className,
      style,
    },
    ref
  ) => {
    const classes = useHashClass(clsx("input-rules", className))
    const icons = useMemo(
      () => ({ validIcon, invalidIcon }),
      [validIcon, invalidIcon]
    )
    return (
      <InputRulesContext.Provider value={icons}>
        <ul
          ref={ref}
          id={id}
          data-testid={testId}
          className={classes}
          style={style as CSSProperties}
          aria-label={accessibilityLabel}
        >
          {children}
        </ul>
      </InputRulesContext.Provider>
    )
  }
)
InputRules.displayName = "InputRules"
