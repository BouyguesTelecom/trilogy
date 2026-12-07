import {
  Children,
  forwardRef,
  useEffect,
  useMemo,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type ReactNode,
  type RefAttributes,
} from "react"
import type { InteractionEvent } from "@/interfaces/interactionEvent/interactionEvent"
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  type GestureResponderEvent,
  type StyleProp,
  type ViewStyle,
} from "react-native"
import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from "react-native-reanimated"

import { useTrilogyContext } from "@/hooks/useTrilogyContext.native"

import { useTabList } from "../list/tabListContext"
import { useTabs } from "../tabsContext"
import { useTabsIndex } from "../tabsIndex"
import { themedStyles } from "./tab.styles.native"
import type { TabProps } from "./tab.types"

export type TabNativeRef = ComponentRef<typeof View>
type Props = PropsWithChildren<TabProps>

const SLIDE_DURATION = 250

const styles = StyleSheet.create({
  tabRoot: { alignItems: "center", justifyContent: "flex-end", flexShrink: 0 },
  tabFullWidth: { flexGrow: 1 },
  tabPressed: { opacity: 0.7 },
  labelView: { alignItems: "center", justifyContent: "center" },
  labelSizer: { textAlign: "center", opacity: 0 },
  labelOverlay: {
    position: "absolute",
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    textAlign: "center",
  },
  lineTrack: { position: "absolute", left: 0, right: 0, bottom: 0 },
  lineIndicator: { position: "absolute", left: 0, right: 0, bottom: 0 },
})

const isText = (child: ReactNode): child is string | number =>
  typeof child === "string" || typeof child === "number"

/**
 * Tab is one option of a tab list. Its children are stacked in a column with the same gap, for example a badge, an icon and a text, above an underline that marks the selected tab. It is selected by a press and shows its `TabPanel`.
 * @param children {ReactNode} Content of the tab, stacked in a column: texts become the label, other elements (an icon, a `Sticker`) are kept as they are
 * @param value {string | number} Identifies the tab and its panel; defaults to the position of the tab, from 0
 * @param disabled {boolean} Prevents the tab from being selected; defaults to false
 * @param accessibilityLabel {string} Accessible name when the content has no text
 * @param testId {string} Test identifier
 * @param style {CSSProperties | StyleProp<ViewStyle | TextStyle>} Inline CSS style on Web or React Native style on Native
 * - -------------------------- WEB PROPERTIES -------------------------------
 * None.
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * None.
 */
export const Tab: ForwardRefExoticComponent<
  Props & RefAttributes<TabNativeRef>
> = forwardRef<TabNativeRef, Props>(
  ({ value, disabled, accessibilityLabel, testId, style, children }, ref) => {
    const tabs = useTabs()
    const list = useTabList()
    const index = useTabsIndex()
    const { mode } = useTrilogyContext()
    const reducedMotion = useReducedMotion()
    const tabValue = value ?? index
    const selected = tabs.value === tabValue
    const color = list.color

    // The underline grows from the middle of the tab when it is selected.
    const progress = useSharedValue(selected ? 1 : 0)
    useEffect(() => {
      const target = selected ? 1 : 0
      progress.set(
        reducedMotion
          ? target
          : withTiming(target, { duration: SLIDE_DURATION })
      )
    }, [selected, progress, reducedMotion])
    const indicatorAnimated = useAnimatedStyle(() => ({
      transform: [{ scaleX: progress.get() }],
    }))

    // Texts become the label, with a bold invisible copy that keeps the width of the tab when it is selected.
    const content = useMemo(
      () =>
        Children.map(children, (child) =>
          isText(child) ? (
            <View style={styles.labelView}>
              <View
                accessibilityElementsHidden
                importantForAccessibility="no-hide-descendants"
              >
                <Text
                  numberOfLines={1}
                  style={[
                    themedStyles.default[mode].labelSizer,
                    styles.labelSizer,
                    themedStyles.default[mode][`textColor_${color}`],
                  ]}
                >
                  {child}
                </Text>
              </View>
              <Text
                numberOfLines={1}
                style={[
                  themedStyles.default[mode].labelText,
                  styles.labelOverlay,
                  themedStyles.default[mode][`textColor_${color}`],
                  selected && themedStyles.default[mode].weightSelected,
                  disabled && themedStyles.default[mode].disabledText,
                ]}
              >
                {child}
              </Text>
            </View>
          ) : (
            child
          )
        ),
      [children, mode, color, selected, disabled]
    )
    const name = useMemo(
      () =>
        accessibilityLabel ??
        (Children.toArray(children).filter(isText).join(" ") || undefined),
      [accessibilityLabel, children]
    )

    return (
      <Pressable
        ref={ref}
        testID={testId}
        style={({ pressed }) => [
          styles.tabRoot,
          themedStyles.default[mode].tabView,
          list.fullWidth && styles.tabFullWidth,
          pressed && !disabled && styles.tabPressed,
          style as StyleProp<ViewStyle>,
        ]}
        disabled={disabled}
        accessibilityRole="tab"
        accessibilityLabel={name}
        accessibilityState={{ selected, disabled: !!disabled }}
        onPress={(event: GestureResponderEvent) =>
          tabs.select(tabValue, event as unknown as InteractionEvent)
        }
      >
        {content}
        <View
          style={[
            styles.lineTrack,
            themedStyles.default[mode].lineTrack,
            color === "inverse" && themedStyles.default[mode].lineTrackInverse,
            disabled && themedStyles.default[mode].disabledLine,
          ]}
          pointerEvents="none"
        />
        <Animated.View
          style={[
            styles.lineIndicator,
            themedStyles.default[mode].lineIndicator,
            themedStyles.default[mode][`lineColor_${color}`],
            indicatorAnimated,
          ]}
          pointerEvents="none"
        />
      </Pressable>
    )
  }
)
Tab.displayName = "Tab"
