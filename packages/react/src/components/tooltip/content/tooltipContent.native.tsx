import {
  Children,
  forwardRef,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { getBackgroundThemeKey } from "@/utils/getBackgroundThemeKey"
import { getTextColorFromBackground } from "@/utils/getTextColorFromBackground"
import { Portal } from "@gorhom/portal"
import {
  Platform,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
  type LayoutChangeEvent,
  type StyleProp,
  type ViewStyle,
} from "react-native"
import { FullWindowOverlay } from "react-native-screens"

import { useTrilogyContext } from "@/hooks/useTrilogyContext.native"

import type { TooltipProps } from "../tooltip.types"
import { TooltipContext, useTooltip } from "../tooltipContext"
import {
  useTooltipNativeAnchor,
  type TooltipNativeFrame,
} from "../tooltipNativeAnchorContext.native"
import { themedStyles } from "./tooltipContent.styles.native"
import type { TooltipContentProps } from "./tooltipContent.types"

const MAX_CONTENT_WIDTH = 320
const ARROW_SIZE = 6
// Keeps the arrow clear of the rounded corners.
const ARROW_MARGIN = ARROW_SIZE * 2

const styles = StyleSheet.create({
  overlay: { position: "absolute", top: 0, right: 0, bottom: 0, left: 0 },
  content: {
    position: "absolute",
    alignSelf: "flex-start",
    flexGrow: 0,
    flexShrink: 1,
  },
  arrowBottom: {
    position: "absolute",
    top: -ARROW_SIZE,
    borderLeftWidth: ARROW_SIZE,
    borderRightWidth: ARROW_SIZE,
    borderBottomWidth: ARROW_SIZE,
    borderLeftColor: "transparent",
    borderRightColor: "transparent",
  },
  arrowTop: {
    position: "absolute",
    bottom: -ARROW_SIZE,
    borderLeftWidth: ARROW_SIZE,
    borderRightWidth: ARROW_SIZE,
    borderTopWidth: ARROW_SIZE,
    borderLeftColor: "transparent",
    borderRightColor: "transparent",
  },
  arrowRight: {
    position: "absolute",
    left: -ARROW_SIZE,
    borderTopWidth: ARROW_SIZE,
    borderBottomWidth: ARROW_SIZE,
    borderRightWidth: ARROW_SIZE,
    borderTopColor: "transparent",
    borderBottomColor: "transparent",
  },
  arrowLeft: {
    position: "absolute",
    right: -ARROW_SIZE,
    borderTopWidth: ARROW_SIZE,
    borderBottomWidth: ARROW_SIZE,
    borderLeftWidth: ARROW_SIZE,
    borderTopColor: "transparent",
    borderBottomColor: "transparent",
  },
})

interface PositionInput {
  anchor: TooltipNativeFrame
  size: { width: number; height: number }
  screenWidth: number
  screenHeight: number
  gutter: number
  gap: number
  placement: NonNullable<TooltipProps["placement"]>
}

const clamp = (value: number, min: number, max: number) =>
  Math.max(min, Math.min(value, Math.max(min, max)))

// The content is centered on the trigger, then kept inside the screen; `arrowOffset` keeps the arrow on the trigger center.
function getPosition({
  anchor,
  size,
  screenWidth,
  screenHeight,
  gutter,
  gap,
  placement,
}: PositionInput): {
  left: number
  top: number
  maxWidth: number
  arrowOffset: number
} {
  const maxWidth = Math.min(MAX_CONTENT_WIDTH, screenWidth - gutter * 2)
  const width = Math.min(size.width, maxWidth)
  const arrowBounds = (length: number) => [
    Math.min(ARROW_MARGIN, length / 2),
    Math.max(length - ARROW_MARGIN, length / 2),
  ]
  if (placement === "left" || placement === "right") {
    const center = anchor.y + anchor.height / 2
    const top = clamp(
      center - size.height / 2,
      gutter,
      screenHeight - gutter - size.height
    )
    const [min, max] = arrowBounds(size.height)
    return {
      left:
        placement === "left"
          ? Math.max(gutter, anchor.x - gap - width)
          : anchor.x + anchor.width + gap,
      top,
      maxWidth,
      arrowOffset: clamp(center - top, min, max),
    }
  }
  const center = anchor.x + anchor.width / 2
  const left = clamp(center - width / 2, gutter, screenWidth - gutter - width)
  const [min, max] = arrowBounds(width)
  return {
    left,
    top:
      placement === "top"
        ? Math.max(gutter, anchor.y - gap - size.height)
        : anchor.y + anchor.height + gap,
    maxWidth,
    arrowOffset: clamp(center - left, min, max),
  }
}

/** TooltipContent portals its label above Native parents, with a background and an arrow pointing to the trigger.
 * @param children {ReactNode} Label content; text is styled automatically
 * @param background {BackgroundColors} Semantic background color; defaults to `secondary`; the text is the default color on a light background, white otherwise
 * @param id {string} Element identifier
 * @param testId {string} Content test identifier
 * @param style {StyleProp<ViewStyle>} Native content style override
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const TooltipContent: ForwardRefExoticComponent<
  PropsWithChildren<TooltipContentProps> &
    RefAttributes<ComponentRef<typeof View>>
> = forwardRef<
  ComponentRef<typeof View>,
  PropsWithChildren<TooltipContentProps>
>(({ children, background = "secondary", id, testId, style }, forwardedRef) => {
  const state = useTooltip()
  const { placement } = state
  const { setContentFrame, setTriggerFrame, triggerFrame, triggerRef } =
    useTooltipNativeAnchor()
  const { spacings, colors, mode } = useTrilogyContext()
  const { width: screenWidth, height: screenHeight } = useWindowDimensions()
  const contentRef = useRef<ComponentRef<typeof View>>(null)
  const [size, setSize] = useState({ width: 0, height: 0 })
  const [placed, setPlaced] = useState(false)

  const backgroundColor = colors[mode][getBackgroundThemeKey(background)]
  const textColor = getTextColorFromBackground(backgroundColor)
  const gutter = spacings.spacingSm
  const gap = spacings.spacingXs
  const anchor = triggerFrame ?? { x: gutter, y: gutter, width: 0, height: 0 }
  const { left, top, maxWidth, arrowOffset } = getPosition({
    anchor,
    size,
    screenWidth,
    screenHeight,
    gutter,
    gap,
    placement,
  })
  const visible = placed && size.width > 0
  const contentPosition = useMemo<ViewStyle>(
    () => ({ left, top, maxWidth, backgroundColor, opacity: visible ? 1 : 0 }),
    [backgroundColor, left, maxWidth, top, visible]
  )
  const arrowStyle = useMemo<ViewStyle>(() => {
    const colorKey = {
      bottom: "borderBottomColor",
      top: "borderTopColor",
      right: "borderRightColor",
      left: "borderLeftColor",
    }[placement] as keyof ViewStyle
    const along =
      placement === "left" || placement === "right"
        ? { top: arrowOffset - ARROW_SIZE }
        : { left: arrowOffset - ARROW_SIZE }
    return { ...along, [colorKey]: backgroundColor }
  }, [arrowOffset, backgroundColor, placement])

  const label = useMemo(
    () =>
      Children.map(children, (child) =>
        typeof child === "string" || typeof child === "number" ? (
          <Text
            style={[
              themedStyles.default[mode].contentText,
              textColor === "inverse"
                ? themedStyles.default[mode].textColorInverse
                : themedStyles.default[mode].textColorPrimary,
            ]}
          >
            {child}
          </Text>
        ) : (
          child
        )
      ),
    [children, mode, textColor]
  )

  useEffect(() => {
    if (!state.open) return
    triggerRef.current?.measureInWindow((x, y, frameWidth, frameHeight) => {
      setTriggerFrame({ x, y, width: frameWidth, height: frameHeight })
      setPlaced(true)
    })
    return () => setPlaced(false)
  }, [screenHeight, screenWidth, setTriggerFrame, state.open, triggerRef])

  const handleLayout = useCallback(
    ({ nativeEvent: { layout } }: LayoutChangeEvent) => {
      setSize((current) =>
        current.width === layout.width && current.height === layout.height
          ? current
          : { width: layout.width, height: layout.height }
      )
      contentRef.current?.measureInWindow((x, y, frameWidth, frameHeight) => {
        setContentFrame({ x, y, width: frameWidth, height: frameHeight })
      })
    },
    [setContentFrame]
  )

  const setRef = useCallback(
    (node: ComponentRef<typeof View> | null) => {
      contentRef.current = node
      if (typeof forwardedRef === "function") forwardedRef(node)
      else if (forwardedRef) forwardedRef.current = node
    },
    [forwardedRef]
  )

  if (!state.open) return null

  const layer = (
    <View pointerEvents="box-none" style={styles.overlay}>
      <View
        ref={setRef}
        nativeID={id ?? state.contentId}
        testID={testId}
        onLayout={handleLayout}
        style={[
          styles.content,
          themedStyles.default[mode].contentView,
          contentPosition,
          style as StyleProp<ViewStyle>,
        ]}
      >
        {label}
        <View
          testID={testId ? `${testId}-arrow` : undefined}
          pointerEvents="none"
          style={[
            placement === "bottom"
              ? styles.arrowBottom
              : placement === "top"
                ? styles.arrowTop
                : placement === "right"
                  ? styles.arrowRight
                  : styles.arrowLeft,
            arrowStyle,
          ]}
        />
      </View>
    </View>
  )

  return (
    <Portal>
      <TooltipContext.Provider value={state}>
        {Platform.OS === "ios" ? (
          <FullWindowOverlay>{layer}</FullWindowOverlay>
        ) : (
          layer
        )}
      </TooltipContext.Provider>
    </Portal>
  )
})
TooltipContent.displayName = "TooltipContent"
