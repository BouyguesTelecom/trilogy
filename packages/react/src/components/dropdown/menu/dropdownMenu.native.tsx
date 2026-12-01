import {
  forwardRef,
  useEffect,
  useMemo,
  useState,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import {
  Modal,
  Pressable,
  ScrollView,
  useWindowDimensions,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native"

import { useTrilogyContext } from "@/hooks/useTrilogyContext.native"

import { useDropdown } from "../dropdownContext"
import { useDropdownNativeAnchor } from "../dropdownNativeAnchorContext.native"
import { useDropdownMenuStyles } from "./dropdownMenu.styles.native"
import type { DropdownMenuProps } from "./dropdownMenu.types"

interface AnchorFrame {
  x: number
  y: number
  width: number
  height: number
}

/** DropdownMenu renders above native parent bounds in a transparent full-screen modal.
 * @param children {ReactNode} Menu items and separators
 * @param id {string} Element identifier
 * @param testId {string} Menu test identifier
 * @param style {StyleProp<ViewStyle>} Native menu panel style override
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Ignored on Native
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const DropdownMenu: ForwardRefExoticComponent<
  PropsWithChildren<DropdownMenuProps> &
    RefAttributes<ComponentRef<typeof ScrollView>>
> = forwardRef<
  ComponentRef<typeof ScrollView>,
  PropsWithChildren<DropdownMenuProps>
>(({ children, id, testId, style }, ref) => {
  const state = useDropdown()
  const anchorRef = useDropdownNativeAnchor()
  const styles = useDropdownMenuStyles()
  const { spacings } = useTrilogyContext()
  const { width: screenWidth, height: screenHeight } = useWindowDimensions()
  const [anchorFrame, setAnchorFrame] = useState<AnchorFrame | null>(null)
  const [contentSize, setContentSize] = useState({ width: 0, height: 0 })

  const gutter = spacings.spacingSm
  const gap = spacings.spacingXxs
  const padding = spacings.spacingXs
  const availableWidth = Math.max(0, screenWidth - gutter * 2)
  const positionAnchor = anchorFrame ?? {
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
  const panelPosition = useMemo<ViewStyle>(
    () => ({
      left,
      top,
      minWidth: Math.max(200, positionAnchor.width),
      maxWidth: availableWidth,
      maxHeight: availableHeight,
    }),
    [availableHeight, availableWidth, left, positionAnchor.width, top]
  )

  useEffect(() => {
    if (!state.open) return
    anchorRef.current?.measureInWindow((x, y, width, height) => {
      setAnchorFrame({ x, y, width, height })
    })
  }, [anchorRef, screenHeight, screenWidth, state.open])

  const handleContentSizeChange = (width: number, height: number) => {
    setContentSize((current) =>
      current.width === width && current.height === height
        ? current
        : { width, height }
    )
  }
  const handleBackdropPress = () => state.setOpen(false)
  const handleRequestClose = () => state.setOpen(false)

  return (
    <Modal
      visible={state.open}
      transparent
      animationType="none"
      presentationStyle="overFullScreen"
      statusBarTranslucent
      onRequestClose={handleRequestClose}
    >
      <View style={styles.overlay.view}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Close dropdown menu"
          onPress={handleBackdropPress}
          style={styles.backdrop.view}
        />
        <ScrollView
          ref={ref}
          nativeID={id ?? state.menuId}
          testID={testId}
          accessibilityRole="menu"
          onContentSizeChange={handleContentSizeChange}
          style={[
            styles.menu.view,
            panelPosition,
            style as StyleProp<ViewStyle>,
          ]}
        >
          {children}
        </ScrollView>
      </View>
    </Modal>
  )
})
DropdownMenu.displayName = "DropdownMenu"
