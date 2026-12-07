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
import type { InteractionEvent } from "@/interfaces/interactionEvent/interactionEvent"
import { Portal } from "@gorhom/portal"
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  useWindowDimensions,
  View,
  type GestureResponderEvent,
  type StyleProp,
  type ViewStyle,
} from "react-native"
import { FullWindowOverlay } from "react-native-screens"

import { useTrilogyContext } from "@/hooks/useTrilogyContext.native"

import { DropdownContext, useDropdown } from "../dropdownContext"
import { useDropdownNativeAnchor } from "../dropdownNativeAnchorContext.native"
import { themedStyles } from "./dropdownMenu.styles.native"
import type { DropdownMenuProps } from "./dropdownMenu.types"

const styles = StyleSheet.create({
  overlayView: { position: "absolute", top: 0, right: 0, bottom: 0, left: 0 },
  backdropView: { position: "absolute", top: 0, right: 0, bottom: 0, left: 0 },
  menuView: {
    position: "absolute",
    alignSelf: "flex-start",
    minWidth: 200,
    boxShadow: "0px 4px 12px rgba(0,0,0,0.14)",
    elevation: 8,
    flexGrow: 0,
    flexShrink: 1,
  },
})

/** DropdownMenu portals its contents above Native parents while preserving background scrolling by default.
 * @param children {ReactNode} Menu items and separators
 * @param id {string} Element identifier
 * @param testId {string} Menu test identifier
 * @param style {StyleProp<ViewStyle>} Native menu panel style override
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const DropdownMenu: ForwardRefExoticComponent<
  PropsWithChildren<DropdownMenuProps> &
    RefAttributes<ComponentRef<typeof ScrollView>>
> = forwardRef<
  ComponentRef<typeof ScrollView>,
  PropsWithChildren<DropdownMenuProps>
>(({ children, id, testId, style }, forwardedRef) => {
  const state = useDropdown()
  const anchor = useDropdownNativeAnchor()
  const { setMenuFrame, setTriggerFrame, triggerFrame, triggerRef } = anchor
  const { mode, spacings } = useTrilogyContext()
  const { width: screenWidth, height: screenHeight } = useWindowDimensions()
  const menuRef = useRef<ComponentRef<typeof ScrollView>>(null)
  const [contentSize, setContentSize] = useState({ width: 0, height: 0 })
  const [placed, setPlaced] = useState(false)

  const gutter = spacings.spacingSm
  const gap = spacings.spacingXxs
  const padding = spacings.spacingXs
  const availableWidth = Math.max(0, screenWidth - gutter * 2)
  const positionAnchor = triggerFrame ?? {
    x: gutter,
    y: gutter,
    width: 0,
    height: 0,
  }
  const estimatedWidth = Math.max(
    200,
    positionAnchor.width,
    contentSize.width + padding * 2
  )
  const menuWidth = Math.min(estimatedWidth, availableWidth)
  const spaceBelow = Math.max(
    0,
    screenHeight - positionAnchor.y - positionAnchor.height - gap - gutter
  )
  const spaceAbove = Math.max(0, positionAnchor.y - gap - gutter)
  const opensAbove = contentSize.height > spaceBelow && spaceAbove > spaceBelow
  const availableHeight = opensAbove ? spaceAbove : spaceBelow
  const menuHeight = Math.min(contentSize.height + padding * 2, availableHeight)
  const left =
    positionAnchor.x + menuWidth > screenWidth - gutter
      ? Math.max(gutter, positionAnchor.x + positionAnchor.width - menuWidth)
      : Math.max(gutter, positionAnchor.x)
  const top = opensAbove
    ? Math.max(gutter, positionAnchor.y - gap - menuHeight)
    : positionAnchor.y + positionAnchor.height + gap
  const visible = placed && contentSize.height > 0
  const panelPosition = useMemo<ViewStyle>(
    () => ({
      left,
      top,
      minWidth: Math.max(200, positionAnchor.width),
      maxWidth: availableWidth,
      maxHeight: availableHeight,
      opacity: visible ? 1 : 0,
    }),
    [availableHeight, availableWidth, left, positionAnchor.width, top, visible]
  )

  const measureMenu = useCallback(() => {
    menuRef.current?.measureInWindow((x, y, width, height) => {
      setMenuFrame({ x, y, width, height })
    })
  }, [setMenuFrame])

  useEffect(() => {
    if (!state.open) return
    triggerRef.current?.measureInWindow((x, y, width, height) => {
      setTriggerFrame({ x, y, width, height })
      setPlaced(true)
    })
    return () => setPlaced(false)
  }, [screenHeight, screenWidth, setTriggerFrame, state.open, triggerRef])

  const handleContentSizeChange = useCallback(
    (width: number, height: number) => {
      setContentSize((current) =>
        current.width === width && current.height === height
          ? current
          : { width, height }
      )
    },
    []
  )

  const handleMenuClose = useCallback(
    (event: GestureResponderEvent) => {
      state.setOpen(false, event as unknown as InteractionEvent)
    },
    [state]
  )

  const setMenuRef = useCallback(
    (node: ComponentRef<typeof ScrollView> | null) => {
      menuRef.current = node
      if (typeof forwardedRef === "function") forwardedRef(node)
      else if (forwardedRef) forwardedRef.current = node
    },
    [forwardedRef]
  )

  if (!state.open) return null

  const menuLayer = (
    <View pointerEvents="box-none" style={styles.overlayView}>
      {state.scrollLock && (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Close dropdown menu"
          onPress={handleMenuClose}
          style={styles.backdropView}
        />
      )}
      <ScrollView
        ref={setMenuRef}
        nativeID={id ?? state.menuId}
        testID={testId}
        accessibilityRole="menu"
        onLayout={measureMenu}
        onContentSizeChange={handleContentSizeChange}
        style={[
          styles.menuView,
          themedStyles.default[mode].menuView,
          panelPosition,
          style as StyleProp<ViewStyle>,
        ]}
      >
        {children}
      </ScrollView>
    </View>
  )

  return (
    <Portal>
      <DropdownContext.Provider value={state}>
        {Platform.OS === "ios" ? (
          <FullWindowOverlay>{menuLayer}</FullWindowOverlay>
        ) : (
          menuLayer
        )}
      </DropdownContext.Provider>
    </Portal>
  )
})
DropdownMenu.displayName = "DropdownMenu"
