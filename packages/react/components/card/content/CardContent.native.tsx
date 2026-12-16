import { CardContext } from '@/components/card/Card.native'
import { ComponentName } from '@/components/enumsComponentsName'
import { useContext, forwardRef } from 'react'
import { View } from 'react-native'
import { memoStyles } from '@/helpers/memoStyles'
import { CardContentNativeRef, CardContentProps } from '@/components/card/content/CardContentProps'

/**
 * CardContent Component
 * Content area of a Card.
 * @param children {ReactNode} Card content.
 * @param testId {string} Test id: `data-testid` on Web, `testID` on Native.
 * @param id {string} Custom id attribute.
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes.
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * @param accessibilityLabel {string} Accessibility label read by screen readers.
 */
const CardContent = forwardRef<CardContentNativeRef, CardContentProps>(
  ({ children, testId, ...others }, ref): JSX.Element => {
    const cardContextValues = useContext(CardContext)

    const styles = memoStyles({
      card: {
        padding: 16,
        minHeight: 10,
        flex: cardContextValues.horizontal ? 1 : 0,
      },
    })

    return (
      <View testID={testId} ref={ref} style={styles.card} {...others}>
        {children}
      </View>
    )
  },
)

CardContent.displayName = ComponentName.CardContent

export default CardContent
