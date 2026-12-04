import {
  forwardRef,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type RefAttributes,
} from "react"
import { Text, View, type StyleProp, type ViewStyle } from "react-native"

import { Text as TrilogyText } from "../text/text.native"
import { Title } from "../title/title.native"
import { useAlertStyles } from "./alert.styles.native"
import { AlertStatus } from "./alert.types"
import type { AlertProps } from "./alert.types"

export type AlertNativeRef = ComponentRef<typeof View>

/**
 * Alert Component
 * @param title {ReactNode} Optional title above the description
 * @param description {ReactNode} Optional supporting message
 * @param icon {ReactNode} Optional icon before the message
 * @param status {AlertStatus | `${AlertStatus}`} Status variant: `information`, `warning`, `success`, or `error`; defaults to `information`
 * @param id {string} Custom native view identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * @param markupTitle {AlertMarkup | `${AlertMarkup}`} HTML element for a text or numeric title: `p` or `h2`–`h6`; defaults to `p`
 * @param markupDescription {AlertMarkup | `${AlertMarkup}`} HTML element for a text or numeric description: `p` or `h2`–`h6`; defaults to `p`
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const Alert: ForwardRefExoticComponent<
  AlertProps & RefAttributes<AlertNativeRef>
> = forwardRef<AlertNativeRef, AlertProps>(
  (
    {
      title,
      description,
      icon,
      status = AlertStatus.information,
      id,
      testId,
      style,
    },
    ref
  ) => {
    const styles = useAlertStyles()
    const generatedStyles = styles[status]

    return (
      <View
        ref={ref}
        id={id}
        testID={testId}
        nativeID={testId}
        accessibilityRole="alert"
        style={[
          styles.base.container,
          generatedStyles.view,
          style as StyleProp<ViewStyle>,
        ]}
      >
        {typeof icon === "string" || typeof icon === "number" ? (
          <Text style={generatedStyles.text}>{icon}</Text>
        ) : (
          icon
        )}
        {(title != null || description != null) && (
          <View style={styles.base.content}>
            {typeof title === "string" || typeof title === "number" ? (
              <Title style={styles.base.title}>{title}</Title>
            ) : (
              title
            )}
            {typeof description === "string" ||
            typeof description === "number" ? (
              <TrilogyText size="sm" style={styles.base.description}>
                {description}
              </TrilogyText>
            ) : (
              description
            )}
          </View>
        )}
      </View>
    )
  }
)

Alert.displayName = "Alert"
