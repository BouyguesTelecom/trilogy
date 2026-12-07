import {
  forwardRef,
  useContext,
  useMemo,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import {
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native"

import { useTrilogyContext } from "@/hooks/useTrilogyContext.native"

import {
  InputRulesContext,
  InputRulesEndContext,
} from "../rules/inputRulesContext"
import { themedStyles } from "./inputRule.styles.native"
import type { InputRuleProps } from "./inputRule.types"
import { resolveInputRuleIcon } from "./inputRuleIcon"

export type InputRuleNativeRef = ComponentRef<typeof View>
type Props = PropsWithChildren<InputRuleProps>

const styles = StyleSheet.create({
  rootView: { width: "50%", flexDirection: "row", alignItems: "flex-start" },
  rootEnd: { flexDirection: "row-reverse", paddingRight: 0 },
  textView: { flexShrink: 1 },
  textEnd: { textAlign: "right" },
})

/**
 * InputRule is one requirement of an input, with its state: a check mark when satisfied, a cross otherwise. The state is also exposed as the accessibility value.
 * @param children {ReactNode} Text of the requirement
 * @param valid {boolean} Whether the requirement is satisfied; defaults to `false`
 * @param validLabel {string} Text announced when satisfied; defaults to `Met`
 * @param invalidLabel {string} Text announced when not satisfied; defaults to `Not met`
 * @param validIcon {ReactNode} Icon when satisfied; defaults to the `validIcon` of the surrounding `InputRules`, then a check mark. Give text as a `Text`
 * @param invalidIcon {ReactNode} Icon when not satisfied; defaults to the `invalidIcon` of the surrounding `InputRules`, then a cross. Give text as a `Text`
 * @param dataAttribute {Record<string, string | boolean | number>} Additional data attributes on the rendered requirement
 * @param accessibilityLabel {string} Accessible name of the rule, replacing its text
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * None.
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const InputRule: ForwardRefExoticComponent<
  Props & RefAttributes<InputRuleNativeRef>
> = forwardRef<InputRuleNativeRef, Props>(
  (
    {
      children,
      valid,
      validLabel = "Met",
      invalidLabel = "Not met",
      validIcon,
      invalidIcon,
      dataAttribute,
      accessibilityLabel,
      id,
      testId,
      style,
    },
    ref
  ) => {
    const { mode } = useTrilogyContext()
    const icons = useContext(InputRulesContext)
    const atEnd = useContext(InputRulesEndContext)
    const custom = valid
      ? resolveInputRuleIcon(validIcon, icons?.validIcon)
      : resolveInputRuleIcon(invalidIcon, icons?.invalidIcon)
    const accessibilityValue = useMemo(
      () => ({ text: valid ? validLabel : invalidLabel }),
      [valid, validLabel, invalidLabel]
    )
    return (
      <View
        {...dataAttribute}
        ref={ref}
        nativeID={id}
        testID={testId}
        role="listitem"
        accessible
        accessibilityLabel={accessibilityLabel}
        accessibilityValue={accessibilityValue}
        style={[
          themedStyles.default[mode].rootView,
          styles.rootView,
          atEnd && [themedStyles.default[mode].rootEnd, styles.rootEnd],
          style as StyleProp<ViewStyle>,
        ]}
      >
        {custom !== undefined ? (
          <View
            testID="input-rule-icon"
            accessibilityElementsHidden
            importantForAccessibility="no-hide-descendants"
          >
            {custom}
          </View>
        ) : (
          <Text
            style={[
              themedStyles.default[mode].iconView,
              valid
                ? themedStyles.default[mode].iconValid
                : themedStyles.default[mode].iconInvalid,
            ]}
            accessibilityElementsHidden
            importantForAccessibility="no"
          >
            {valid ? "✓" : "✕"}
          </Text>
        )}
        <Text
          style={[
            themedStyles.default[mode].textView,
            styles.textView,
            atEnd && styles.textEnd,
          ]}
        >
          {children}
        </Text>
      </View>
    )
  }
)
InputRule.displayName = "InputRule"
