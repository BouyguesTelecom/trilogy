import {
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
import { Portal } from "@gorhom/portal"
import {
  Platform,
  StyleSheet,
  useWindowDimensions,
  View,
  type LayoutChangeEvent,
  type StyleProp,
  type ViewStyle,
} from "react-native"
import { FullWindowOverlay } from "react-native-screens"

import { useTrilogyContext } from "@/hooks/useTrilogyContext.native"

import type { PopoverProps } from "../popover.types"
import { PopoverContext, usePopover } from "../popoverContext"
import {
  usePopoverNativeAnchor,
  type PopoverNativeFrame,
} from "../popoverNativeAnchorContext.native"
import { themedStyles } from "./popoverContent.styles.native"
import type { PopoverContentProps } from "./popoverContent.types"

interface PositionInput {
  anchor: PopoverNativeFrame
  size: { width: number; height: number }
  screenWidth: number
  screenHeight: number
  gutter: number
  gap: number
  placement: PopoverProps["placement"]
}

const styles = StyleSheet.create({
  overlay: { position: "absolute", top: 0, right: 0, bottom: 0, left: 0 },
  content: {
    position: "absolute",
    alignSelf: "flex-start",
    boxShadow: "0px 4px 12px rgba(0,0,0,0.14)",
    elevation: 8,
    flexGrow: 0,
    flexShrink: 1,
  },
})

// Sans placement : sous le trigger, retournée au-dessus s'il manque de la place.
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
  maxHeight: number
} {
  const maxWidth = Math.max(0, screenWidth - gutter * 2)
  const width = Math.min(size.width, maxWidth)
  if (placement === "left" || placement === "right") {
    const maxHeight = Math.max(0, screenHeight - gutter * 2)
    const height = Math.min(size.height, maxHeight)
    const side =
      placement === "left"
        ? anchor.x - gap - width
        : anchor.x + anchor.width + gap
    return {
      left: Math.max(gutter, Math.min(side, screenWidth - gutter - width)),
      top: Math.max(gutter, Math.min(anchor.y, screenHeight - gutter - height)),
      maxWidth,
      maxHeight,
    }
  }
  const spaceBelow = Math.max(
    0,
    screenHeight - anchor.y - anchor.height - gap - gutter
  )
  const spaceAbove = Math.max(0, anchor.y - gap - gutter)
  const opensAbove = placement
    ? placement === "top"
    : size.height > spaceBelow && spaceAbove > spaceBelow
  const maxHeight = opensAbove ? spaceAbove : spaceBelow
  const height = Math.min(size.height, maxHeight)
  return {
    left:
      anchor.x + width > screenWidth - gutter
        ? Math.max(gutter, anchor.x + anchor.width - width)
        : Math.max(gutter, anchor.x),
    top: opensAbove
      ? Math.max(gutter, anchor.y - gap - height)
      : anchor.y + anchor.height + gap,
    maxWidth,
    maxHeight,
  }
}

/** PopoverContent portals its panel above Native parents, anchored to the trigger.
 * @param children {ReactNode} Panel content
 * @param id {string} Element identifier
 * @param testId {string} Panel test identifier
 * @param style {StyleProp<ViewStyle>} Native panel style override
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const PopoverContent: ForwardRefExoticComponent<
  PropsWithChildren<PopoverContentProps> &
    RefAttributes<ComponentRef<typeof View>>
> = forwardRef<
  ComponentRef<typeof View>,
  PropsWithChildren<PopoverContentProps>
>(({ children, id, testId, style }, forwardedRef) => {
  const state = usePopover()
  const { setContentFrame, setTriggerFrame, triggerFrame, triggerRef } =
    usePopoverNativeAnchor()
  const { spacings, mode } = useTrilogyContext()
  const { width: screenWidth, height: screenHeight } = useWindowDimensions()
  const contentRef = useRef<ComponentRef<typeof View>>(null)
  const [size, setSize] = useState({ width: 0, height: 0 })
  const [placed, setPlaced] = useState(false)

  const gutter = spacings.spacingSm
  const gap = spacings.spacingXxs
  const anchor = triggerFrame ?? { x: gutter, y: gutter, width: 0, height: 0 }
  const { left, top, maxWidth, maxHeight } = getPosition({
    anchor,
    size,
    screenWidth,
    screenHeight,
    gutter,
    gap,
    placement: state.placement,
  })
  const visible = placed && size.width > 0
  const panelPosition = useMemo<ViewStyle>(
    () => ({ left, top, maxWidth, maxHeight, opacity: visible ? 1 : 0 }),
    [left, maxHeight, maxWidth, top, visible]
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
          themedStyles.default[mode].content,
          panelPosition,
          style as StyleProp<ViewStyle>,
        ]}
      >
        {children}
      </View>
    </View>
  )

  return (
    <Portal>
      <PopoverContext.Provider value={state}>
        {Platform.OS === "ios" ? (
          <FullWindowOverlay>{layer}</FullWindowOverlay>
        ) : (
          layer
        )}
      </PopoverContext.Provider>
    </Portal>
  )
})
PopoverContent.displayName = "PopoverContent"
