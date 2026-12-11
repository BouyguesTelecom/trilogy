import {
  Children,
  forwardRef,
  useMemo,
  type CSSProperties,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { clsx } from "@/utils/clsx"

import { useHashClass } from "@/hooks/useHashClass"

import type { BreadcrumbProps } from "./breadcrumb.types"

/**
 * Breadcrumb navigation.
 * @param children {ReactNode} Ordered breadcrumb items
 * @param accessibilityLabel {string} Navigation landmark name; defaults to `Breadcrumb`
 * @param id {string} Navigation identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Style override
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const Breadcrumb: ForwardRefExoticComponent<
  PropsWithChildren<BreadcrumbProps> & RefAttributes<HTMLElement>
> = forwardRef<HTMLElement, PropsWithChildren<BreadcrumbProps>>(
  (
    {
      children,
      accessibilityLabel = "Breadcrumb",
      id,
      testId,
      className,
      style,
    },
    ref
  ) => {
    const classes = useHashClass(clsx("breadcrumb", className))
    const listClass = useHashClass("breadcrumb-list")
    const iconClass = useHashClass(clsx("icon"))
    const separatorIconClass = useHashClass(clsx("breadcrumb-separator-icon"))
    const items = useMemo(() => Children.toArray(children), [children])
    return (
      <nav
        ref={ref}
        id={id}
        data-testid={testId}
        className={classes}
        style={style as CSSProperties}
        aria-label={accessibilityLabel}
      >
        <ol className={listClass}>
          {items.map((child, index) => (
            <li
              key={
                child && typeof child === "object" && "key" in child
                  ? child.key
                  : index
              }
            >
              {index > 0 && (
                <span aria-hidden="true" className={iconClass}>
                  <i aria-hidden="true" className={separatorIconClass} />
                </span>
              )}
              {child}
            </li>
          ))}
        </ol>
      </nav>
    )
  }
)
Breadcrumb.displayName = "Breadcrumb"
