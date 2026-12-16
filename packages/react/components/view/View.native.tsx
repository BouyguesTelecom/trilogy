import { forwardRef } from "react"
import { ImageBackground, TouchableOpacity, View as ViewNative } from 'react-native'
import { memoStyles } from '@/helpers/memoStyles'
import { getAlignStyle } from "@/objects/facets/Alignable"
import { getJustifyStyle } from "@/objects/facets/Justifiable"
import { getColorStyle, TrilogyColor } from "@/objects/facets/Color"
import { ViewNativeRef, ViewProps } from "@/components/view/ViewProps"
import { ComponentName } from "@/components/enumsComponentsName"

/**
 * View Component
 * Generic layout container, equivalent of a div on Web and a View on Native.
 * @param children {ReactNode} View content
 * @param backgroundColor {TrilogyColor} Background color
 * @param backgroundSrc {string} Background image source (Web: replaces the style prop)
 * @param fullwidth {boolean} Makes the view take the full width. Default: true.
 * @param flexable {boolean} Enables flex layout (Native: flex 1 instead of 0)
 * @param justify {Justify} Main-axis alignment of the content (CENTER|START|END|SPACE_BETWEEN|SPACE_AROUND|SPACE_EVENLY)
 * @param align {Align} Cross-axis alignment of the content (CENTER|START|END|STRETCH)
 * @param style {Object} Custom inline style
 * @param onClick {(event?: OnClickEvent) => void} Called on click (Native: on press of a wrapper around the children); the event may be undefined.
 * @param id {string} Custom id attribute (Native: also used as testID and nativeID)
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param markup {ViewMarkup} HTML tag (BUTTON|INPUT|A|SPAN|DIV|P|UL|LI|LABEL|MAIN|SUMMARY|DETAILS|OL|DL|DT|DD|DIALOG). Default: div.
 * @param loading {Loading} Loading state (LOADING|LOADED), or true for the loading style
 * @param inverted {boolean} Uses the inverted color style
 * @param className {string} Additional CSS classes
 * @param testId {string} Test id for test integration (data-testid)
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * @param bottom {boolean} Positions the view absolutely at the bottom
 * @param accessibilityLabel {string} Accessibility label
 */
const View = forwardRef<ViewNativeRef, ViewProps>(({
  children,
  style,
  onClick,
  flexable,
  bottom,
  backgroundColor,
  backgroundSrc,
  id,
  justify,
  fullwidth = true,
  align,
  ...others
}, ref): JSX.Element => {
  const viewColor =
    (backgroundColor && getColorStyle(backgroundColor as TrilogyColor)) || "transparent"

  const styles = memoStyles({
    view: {
      flex: flexable ? 1 : 0,
      backgroundColor: viewColor,
      width: fullwidth ? "100%" : "auto",
      ...(justify && { justifyContent: getJustifyStyle(justify) }),
      ...(align && { alignItems: getAlignStyle(align) }),
    },
    bottom: {
      position: "absolute",
      bottom: 0,
      width: fullwidth ? "100%" : "auto",
    },
    sectionImage: {
      flex: flexable ? 1 : 0,
      width: "100%",
      height: "auto",
    },
  })

  let returnView = (
    <ViewNative
      ref={ref}
      testID={id}
      nativeID={id}
      style={[styles.view, bottom && styles.bottom, style]}
      {...others}
    >
      {children}
    </ViewNative>
  )
  if (!children) {
    returnView = (
      <ViewNative
        ref={ref}
        testID={id}
        nativeID={id}
        style={[styles.view, bottom && styles.bottom, style]}
        {...others}
      />
    )
  }

  if (onClick) {
    returnView = (
      <ViewNative
        ref={ref}
        testID={id}
        nativeID={id}
        style={[styles.view, bottom && styles.bottom, style]}
        {...others}
      >
        <TouchableOpacity activeOpacity={1} onPress={onClick}>
          {children}
        </TouchableOpacity>
      </ViewNative>
    )
  }

  return backgroundSrc ? (
    <ImageBackground
      style={styles.sectionImage}
      source={
        typeof backgroundSrc === "number"
          ? backgroundSrc
          : { uri: backgroundSrc }
      }
    >
      {returnView}
    </ImageBackground>
  ) : (
    returnView
  )
})

View.displayName = ComponentName.View

export default View
