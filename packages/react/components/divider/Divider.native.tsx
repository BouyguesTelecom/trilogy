import { ComponentName } from '@/components/enumsComponentsName'
import { Icon, IconColor } from '@/components/icon'
import { Text } from '@/components/text'
import { getColorStyle, TrilogyColor } from '@/objects/facets/Color'
import { forwardRef, useMemo, useState } from 'react'
import { Theme } from '@/constants/theme'
import { View } from 'react-native'
import { memoStyles } from '@/helpers/memoStyles'
import { DividerNativeRef, DividerProps } from '@/components/divider/DividerProps'

/**
 * Divider Component
 * Horizontal separator, optionally with a text or an icon in its middle.
 * @param content {string} Text displayed in the middle of the divider; takes precedence over `iconName`
 * @param iconName {IconNameValues | IconName} Icon displayed in the middle of the divider when there is no `content`
 * @param unboxed {boolean} Full-width separator inside another component
 * @param marginless {boolean} Web: removes the divider margin; Native: stretches the divider like `unboxed` (margin kept)
 * @param testId {string} Test id (`data-testid` on Web, default `separator`; `testID` on Native)
 * @param id {string} Custom id attribute. Native: applied as `nativeID` on the separator line(s), not on the root view when `content` or `iconName` is set
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * @param inverted {boolean} Inverted divider color
 */
const Divider = forwardRef<DividerNativeRef, DividerProps>(
  ({ content, unboxed, marginless, iconName, testId, ...others }, ref): JSX.Element => {
    const [textWidth, setTextWidth] = useState(0)
    const [containerWidth, setContainerWidth] = useState(0)
    const dividerColor = getColorStyle(TrilogyColor.NEUTRAL)

    const styles = memoStyles({
      divider: {
        marginBottom: 16,
        marginTop: 16,
        borderBottomColor: dividerColor,
        borderBottomWidth: 1,
        borderRadius: Theme.radius.full,
        width: '100%',
        alignSelf: ((unboxed || marginless) && 'stretch') || 'auto',
      },
      dividerContent: {
        borderBottomColor: dividerColor,
        borderBottomWidth: 1,
        alignSelf: 'center',
        justifyContent: 'center',
        width: `${((containerWidth - (textWidth + 16)) / 2 / containerWidth) * 100}%`,
      },
      container: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        maxWidth: '100%',
      },
      content: {
        justifyContent: 'center',
        backgroundColor: 'transparent',
        borderRadius: iconName ? 50 : 0,
        padding: iconName ? 6 : 0,
      },
      textContent: {
        textAlign: 'center',
        color: getColorStyle(TrilogyColor.MAIN),
      },
    })

    const ContentDivider = useMemo(() => {
      if (content) return <Text style={styles.textContent}>{content}</Text>
      if (iconName && !content) return <Icon name={iconName} color={IconColor.MAIN} testId='icon-id' />
    }, [content, iconName])

    if (content || iconName) {
      return (
        <View
          testID={testId}
          ref={ref}
          style={styles.container}
          onLayout={(event) => {
            setContainerWidth(event.nativeEvent.layout.width)
          }}
        >
          <View style={styles.dividerContent} {...others} />
          <View
            style={styles.content}
            onLayout={(event) => {
              setTextWidth(event.nativeEvent.layout.width)
            }}
          >
            {ContentDivider}
          </View>
          <View style={styles.dividerContent} {...others} />
        </View>
      )
    }

    return <View testID={testId} style={styles.divider} {...others} />
  },
)

Divider.displayName = ComponentName.Divider

export default Divider
