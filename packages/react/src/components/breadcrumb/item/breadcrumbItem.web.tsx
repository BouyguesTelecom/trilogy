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

import type { BreadcrumbItemProps } from "./breadcrumbItem.types"

/**
 * BreadcrumbItem navigation link or current page.
 * @param children {ReactNode} Item label
 * @param active {boolean} Marks the current page; defaults to false
 * @param href {string} Link destination
 * @param routerLink {ElementType} Router link component receiving `to`
 * @param onClick {(event: ClickEvent) => void} Called with the original activation event; preventDefault cancels link navigation
 * @param accessibilityLabel {string} Accessible item name, especially for icon-only controls
 * @param id {string} Element identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Style override
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const BreadcrumbItem: ForwardRefExoticComponent<
  PropsWithChildren<BreadcrumbItemProps> & RefAttributes<HTMLElement>
> = forwardRef<HTMLElement, PropsWithChildren<BreadcrumbItemProps>>(
  (
    {
      children,
      active = false,
      href,
      routerLink,
      onClick,
      accessibilityLabel,
      id,
      testId,
      className,
      style,
    },
    ref
  ) => {
    const classes = useHashClass(
      clsx("breadcrumb-item", active && "breadcrumb-item--active", className)
    )
    const Component: ElementType = href
      ? (routerLink ?? "a")
      : onClick
        ? "button"
        : "span"
    return (
      <Component
        ref={ref as Ref<any>}
        id={id}
        data-testid={testId}
        className={classes}
        style={style as CSSProperties}
        aria-current={active ? "page" : undefined}
        aria-label={accessibilityLabel}
        type={Component === "button" ? "button" : undefined}
        onClick={onClick}
        href={Component === "a" ? href : undefined}
        to={href && routerLink ? href : undefined}
      >
        {children}
      </Component>
    )
  }
)
BreadcrumbItem.displayName = "BreadcrumbItem"
