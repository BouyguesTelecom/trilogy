import { ComponentName } from '@/components/enumsComponentsName'
import { StatesContext } from '@/context/providerStates'
import { getColorStyle, TrilogyColor } from '@/objects/facets/Color'
import { forwardRef, useContext } from 'react'
import { Text, View } from 'react-native'
import { memoStyles } from '@/helpers/memoStyles'
import { BoxHeaderNativeRef, BoxHeaderProps } from '@/components/box/header/BoxHeaderProps'
import { getPaddingStyle } from '@/objects/facets/Padding'
import { BoxContext } from '@/components/box/context/boxContext'

/**
 * BoxHeader Component
 * Header area of a Box.
 * @param children {ReactNode} Header content. A plain string is wrapped in a `p` on Web and a Text on Native.
 * @param variant {TrilogyColor | TrilogyColorValues} Background color of the header. Web: no background class when unset. Native: default `MAIN`.
 * @param verticalAlign {Align | AlignValues | Alignable | AlignableValues} Has no effect: it is not read by the component on either platform.
 * @param testId {string} Test id: `data-testid` on Web, `testID` on Native.
 * @param id {string} Custom id attribute.
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param align {Align | AlignValues | Alignable | AlignableValues} Horizontal alignment of the header content (START|CENTER|END); STRETCH adds no class.
 * @param className {string} Additional CSS classes.
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * @param accessibilityLabel {string} Accessibility label read by screen readers.
 */
const BoxHeader = forwardRef<BoxHeaderNativeRef, BoxHeaderProps>(
  ({ children, variant, testId, ...others }, ref): JSX.Element => {
    const statesContext = useContext(StatesContext)
    const headerBgc = variant ? getColorStyle(variant) : getColorStyle(TrilogyColor.MAIN)
    const textColor = getColorStyle(TrilogyColor.BACKGROUND)
    const { padding } = useContext(BoxContext)

    const styles = memoStyles({
      boxHeader: {
        width: '100%',
        backgroundColor: headerBgc,
        padding: 10,
        paddingLeft: getPaddingStyle(padding ?? 'md'),
        marginTop: (statesContext.active && -2) || (statesContext.flat && -1) || 0,
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        flexDirection: 'row',
      },
      text: {
        color: textColor,
        fontSize: 15,
        fontWeight: '600',
      },
      helpContainer: {
        alignSelf: 'center',
      },
      help: {
        fontSize: 12,
        color: textColor,
        fontWeight: '600',
        lineHeight: 15,
      },
    })

    return (
      <View style={[styles.boxHeader]} ref={ref} testID={testId} {...others}>
        {children && typeof children.valueOf() === 'string' ? (
          <Text style={styles.text}>{String(children)}</Text>
        ) : (
          children
        )}
      </View>
    )
  },
)

BoxHeader.displayName = ComponentName.BoxHeader

export default BoxHeader
