import { ComponentName } from '@/components/enumsComponentsName'
import { getColorStyle } from '@/objects/facets/Color'
import { forwardRef, useContext } from 'react'
import { Text, View } from 'react-native'
import { memoStyles } from '@/helpers/memoStyles'
import { BoxFooterNativeRef, BoxFooterProps } from '@/components/box/footer/BoxFooterProps'
import { BoxContext } from '@/components/box/context/boxContext'
import { getPaddingStyle } from '@/objects/facets/Padding'

/**
 * BoxFooter Component
 * Footer area of a Box.
 * @param children {ReactNode} Footer content. Native wraps a plain string in a Text.
 * @param backgroundColor {TrilogyColor | TrilogyColorValues} Background color of the footer.
 * @param testId {string} Test id: `data-testid` on Web, `testID` on Native.
 * @param id {string} Custom id attribute.
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes.
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * @param accessibilityLabel {string} Accessibility label read by screen readers.
 */
const BoxFooter = forwardRef<BoxFooterNativeRef, BoxFooterProps>(
  ({ children, backgroundColor, testId, ...others }, ref): JSX.Element => {
    const { padding } = useContext(BoxContext)

    const styles = memoStyles({
      boxFooter: {
        padding: getPaddingStyle(padding ?? 'md'),
        justifyContent: 'center',
        backgroundColor: backgroundColor ? getColorStyle(backgroundColor) : 'transparent',
      },
    })

    return (
      <View ref={ref} style={[styles.boxFooter]} testID={testId} {...others}>
        {children && typeof children.valueOf() === 'string' ? <Text>{String(children)}</Text> : children}
      </View>
    )
  },
)

BoxFooter.displayName = ComponentName.BoxFooter

export default BoxFooter
