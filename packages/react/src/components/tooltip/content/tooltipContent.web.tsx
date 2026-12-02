import {
  forwardRef,
  useEffect,
  type CSSProperties,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { theme } from "@/constants/theme"
import { clsx } from "@/utils/clsx"
import { getBackgroundThemeKey } from "@/utils/getBackgroundThemeKey"
import { getTextColorFromBackground } from "@/utils/getTextColorFromBackground"
import { OverlayPortal } from "@/utils/overlayPortal.web"

import { useAnchorPoint } from "@/hooks/useAnchorPoint.web"
import { useHashClass } from "@/hooks/useHashClass.web"

import { useTooltipAnchor } from "../tooltipAnchorContext.web"
import { useTooltip } from "../tooltipContext"
import type { TooltipContentProps } from "./tooltipContent.types"

/** TooltipContent displays the label with a background and an arrow pointing to the trigger.
 * @param children {ReactNode} Label content
 * @param background {BackgroundColors} Semantic background color; defaults to `secondary`; the text is the default color on a light background, white otherwise
 * @param id {string} Content identifier
 * @param testId {string} Test identifier
 * @param style {CSSProperties} Style override
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const TooltipContent: ForwardRefExoticComponent<
  PropsWithChildren<TooltipContentProps> & RefAttributes<HTMLDivElement>
> = forwardRef<HTMLDivElement, PropsWithChildren<TooltipContentProps>>(
  (
    { children, background = "secondary", id, testId, className, style },
    ref
  ) => {
    const { open, contentId, placement, setContentId } = useTooltip()
    const anchor = useTooltipAnchor()
    const point = useAnchorPoint(anchor, open, placement, {
      offset: 8,
      align: "center",
    })
    // Web has no JS theme mode, so the text color is computed from the light theme colors.
    const textColor = getTextColorFromBackground(
      theme.colors.light[getBackgroundThemeKey(background)]
    )
    const classes = useHashClass(
      clsx(
        "tooltip-content",
        `tooltip-content--${placement}`,
        background === "background" ? "bg" : `bg-${background}`,
        `text-${textColor}`,
        className
      )
    )

    useEffect(() => {
      setContentId(id)
      return () => setContentId(undefined)
    }, [id, setContentId])

    if (!open) return null
    return (
      <OverlayPortal anchor={anchor}>
        <div
          ref={ref}
          id={id ?? contentId}
          data-testid={testId}
          className={classes}
          style={{ ...point, ...(style as CSSProperties) }}
          role="tooltip"
          data-placement={placement}
        >
          {children}
        </div>
      </OverlayPortal>
    )
  }
)
TooltipContent.displayName = "TooltipContent"
