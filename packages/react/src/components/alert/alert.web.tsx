import {
  forwardRef,
  type CSSProperties,
  type ForwardRefExoticComponent,
  type Ref,
  type RefAttributes,
} from "react"
import { clsx } from "@/utils/clsx"

import { useHashClass } from "@/hooks/useHashClass.web"

import { Text } from "../text/text.web"
import { Title } from "../title/title.web"
import { AlertMarkup, type AlertProps } from "./alert.types"

export type AlertRef = HTMLElement

/**
 * Alert Component
 * @param title {ReactNode} Optional title above the description
 * @param description {ReactNode} Optional supporting message
 * @param icon {ReactNode} Optional icon before the message
 * @param status {AlertStatus | `${AlertStatus}`} Status variant: `information`, `warning`, `success`, or `error`; unset by default on Web
 * @param testId {string} Test identifier
 * @param id {string} Custom element identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * @param markupTitle {AlertMarkup | `${AlertMarkup}`} HTML element for a text or numeric title: `p` or `h2`–`h6`; defaults to `p`
 * @param markupDescription {AlertMarkup | `${AlertMarkup}`} HTML element for a text or numeric description: `p` or `h2`–`h6`; defaults to `p`
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const Alert: ForwardRefExoticComponent<
  AlertProps & RefAttributes<AlertRef>
> = forwardRef<AlertRef, AlertProps>(
  (
    {
      status,
      testId,
      className,
      id,
      markupTitle,
      markupDescription,
      style,
      title,
      description,
      icon,
    },
    ref
  ) => {
    const classes = useHashClass(
      clsx("alert", status && `alert--${status}`, className)
    )
    const contentClass = useHashClass("alert-content")
    const titleMarkup = Object.values(AlertMarkup).includes(
      markupTitle as AlertMarkup
    )
      ? (markupTitle as AlertMarkup)
      : AlertMarkup.p
    const descriptionMarkup = Object.values(AlertMarkup).includes(
      markupDescription as AlertMarkup
    )
      ? (markupDescription as AlertMarkup)
      : AlertMarkup.p

    return (
      <div
        data-testid={testId}
        ref={ref as Ref<HTMLDivElement>}
        id={id}
        role="alert"
        className={classes}
        style={style as CSSProperties}
      >
        {icon}
        {(title != null || description != null) && (
          <div className={contentClass}>
            {typeof title === "string" || typeof title === "number" ? (
              <Title markup={titleMarkup}>{title}</Title>
            ) : (
              title
            )}
            {typeof description === "string" ||
            typeof description === "number" ? (
              <Text size="sm" markup={descriptionMarkup}>
                {description}
              </Text>
            ) : (
              description
            )}
          </div>
        )}
      </div>
    )
  }
)

Alert.displayName = "Alert"
