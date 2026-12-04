import {
  forwardRef,
  useContext,
  type CSSProperties,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { clsx } from "@/utils/clsx"

import { useHashClass } from "@/hooks/useHashClass.web"

import { InputRulesContext } from "../rules/inputRulesContext"
import type { InputRuleProps } from "./inputRule.types"
import { resolveInputRuleIcon } from "./inputRuleIcon"

export type InputRuleRef = HTMLLIElement
type Props = PropsWithChildren<InputRuleProps>

/**
 * InputRule is one requirement of an input, with its state: a check mark when satisfied, a cross otherwise. The state is also written in text for assistive technologies.
 * @param children {ReactNode} Text of the requirement
 * @param valid {boolean} Whether the requirement is satisfied; defaults to `false`
 * @param validLabel {string} Text announced when satisfied; defaults to `Met`
 * @param invalidLabel {string} Text announced when not satisfied; defaults to `Not met`
 * @param validIcon {ReactNode} Icon when satisfied; defaults to the `validIcon` of the surrounding `InputRules`, then a check mark
 * @param invalidIcon {ReactNode} Icon when not satisfied; defaults to the `invalidIcon` of the surrounding `InputRules`, then a cross
 * @param dataAttribute {Record<string, string | boolean | number>} Additional data attributes on the rendered requirement
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const InputRule: ForwardRefExoticComponent<
  Props & RefAttributes<InputRuleRef>
> = forwardRef<InputRuleRef, Props>(
  (
    {
      children,
      valid,
      validLabel = "Met",
      invalidLabel = "Not met",
      validIcon,
      invalidIcon,
      dataAttribute,
      id,
      testId,
      className,
      style,
    },
    ref
  ) => {
    const icons = useContext(InputRulesContext)
    const custom = valid
      ? resolveInputRuleIcon(validIcon, icons?.validIcon)
      : resolveInputRuleIcon(invalidIcon, icons?.invalidIcon)
    const icon = custom !== undefined ? custom : valid ? "✓" : "✕"
    const classes = useHashClass(
      clsx("input-rule", valid && "input-rule--valid", className)
    )
    const iconClass = useHashClass("input-rule-icon")
    const textClass = useHashClass("input-rule-text")
    const stateClass = useHashClass("input-rule-state")
    return (
      <li
        {...dataAttribute}
        ref={ref}
        id={id}
        data-testid={testId}
        className={classes}
        style={style as CSSProperties}
      >
        <span className={iconClass} aria-hidden="true">
          {icon}
        </span>
        <span className={textClass}>{children}</span>
        <span className={stateClass}>{valid ? validLabel : invalidLabel}</span>
      </li>
    )
  }
)
InputRule.displayName = "InputRule"
