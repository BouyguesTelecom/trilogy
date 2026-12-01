import {
  forwardRef,
  type CSSProperties,
  type ElementType,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type Ref,
  type RefAttributes,
} from "react"
import { clsx } from "@/utils/clsx"

import { useHashClass } from "@/hooks/useHashClass.web"

import { AlertTitleMarkup, type AlertTitleProps } from "./alertTitle.types"

export type AlertTitleRef = HTMLElement
type Props = PropsWithChildren<AlertTitleProps>

/**
 * AlertTitle Component
 * @param children {ReactNode} Alert title content
 * @param id {string} Custom element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param markup {AlertTitleMarkup | `${AlertTitleMarkup}`} HTML element: `p`, `h2`, `h3`, `h4`, `h5`, or `h6`; defaults to `p`
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const AlertTitle: ForwardRefExoticComponent<
  Props & RefAttributes<AlertTitleRef>
> = forwardRef<AlertTitleRef, Props>(
  ({ testId, className, id, markup, style, children, ...others }, ref) => {
    const classes = useHashClass(clsx("title", "title--size-base", className))

    const Component: ElementType =
      markup &&
      Object.values(AlertTitleMarkup).includes(markup as AlertTitleMarkup)
        ? (markup as ElementType)
        : "p"

    return (
      <Component
        data-testid={testId}
        ref={ref as Ref<any>}
        id={id}
        className={classes}
        style={style as CSSProperties}
        {...others}
      >
        {children}
      </Component>
    )
  }
)

AlertTitle.displayName = "AlertTitle"
