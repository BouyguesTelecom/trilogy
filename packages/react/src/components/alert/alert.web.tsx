import {
  forwardRef,
  type CSSProperties,
  type ElementType,
  type ForwardRefExoticComponent,
  type Ref,
  type RefAttributes,
} from "react"
import { clsx } from "@/utils/clsx"

import { useHashClass } from "@/hooks/useHashClass"

import { AlertMarkup, AlertStatus, type AlertProps } from "./alert.types"

export type AlertRef = HTMLElement

/**
 * Alert Component
 * @param title {ReactNode} Optional title above the description
 * @param description {ReactNode} Optional supporting message
 * @param status {AlertStatus | `${AlertStatus}`} Status variant: `information`, `warning`, `success`, or `error`; defaults to `information`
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
      status = AlertStatus.information,
      testId,
      className,
      id,
      style,
      title,
      description,
      markupTitle,
      markupDescription,
    },
    ref
  ) => {
    const contentClass = useHashClass("alert-content")
    const titleClass = useHashClass(clsx("alert-title"))
    const descriptionClass = useHashClass(clsx("alert-description"))
    const iconClass = useHashClass(clsx("icon"))
    const iconStatusClass = useHashClass(
      clsx(status ? `alert-${status}-icon` : "alert-information-icon")
    )
    const classes = useHashClass(
      clsx("alert", status && `alert--${status}`, className)
    )

    const TitleElement: ElementType = Object.values(AlertMarkup).includes(
      markupTitle as AlertMarkup
    )
      ? (markupTitle as AlertMarkup)
      : AlertMarkup.p
    const DescriptionElement: ElementType = Object.values(AlertMarkup).includes(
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
        <span aria-hidden="true" className={iconClass}>
          <i aria-hidden="true" className={iconStatusClass} />
        </span>

        {(title != null || description != null) && (
          <div className={contentClass}>
            {typeof title === "string" || typeof title === "number" ? (
              <TitleElement className={titleClass}>{title}</TitleElement>
            ) : (
              title
            )}
            {typeof description === "string" ||
            typeof description === "number" ? (
              <DescriptionElement className={descriptionClass}>
                {description}
              </DescriptionElement>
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
