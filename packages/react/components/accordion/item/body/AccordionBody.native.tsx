import { ComponentName } from '@/components/enumsComponentsName'
import { forwardRef } from 'react'
import { View } from 'react-native'
import { memoStyles } from '@/helpers/memoStyles'
import { AccordionBodyNativeRef, AccordionBodyProps } from '@/components/accordion/item/body/AccordionBodyProps'

/**
 * AccordionBody Component
 * Collapsible content of an AccordionItem.
 * @param children {ReactNode} Body content
 * @param testId {string} Test id (`data-testid` on Web, `testID` on Native)
 * @param id {string} Custom id attribute. Native: forwarded to the View
 * @param className {string} Web: additional CSS classes. Native: no effect
 */
const AccordionBody = forwardRef<AccordionBodyNativeRef, AccordionBodyProps>(
  ({ children, testId, ...others }, ref): JSX.Element => {
    const styles = memoStyles({
      accordionBody: {},
    })

    return (
      <View ref={ref} style={[styles.accordionBody]} testID={testId} {...others}>
        {children}
      </View>
    )
  },
)

AccordionBody.displayName = ComponentName.AccordionBody

export default AccordionBody
