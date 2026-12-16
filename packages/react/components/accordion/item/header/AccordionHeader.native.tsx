import { ComponentName } from '@/components/enumsComponentsName'
import { forwardRef } from 'react'
import { View } from 'react-native'
import { memoStyles } from '@/helpers/memoStyles'
import { AccordionHeaderNativeRef, AccordionHeaderProps } from '@/components/accordion/item/header/AccordionHeaderProps'

/**
 * AccordionHeader Component
 * Always visible title of an AccordionItem.
 * @param children {ReactNode} Header content
 * @param testId {string} Web: test id set as `data-testid`. Native: not applied
 * @param id {string} Web: custom id attribute. Native: not applied
 * @param className {string} Web: additional CSS classes. Native: not applied
 */
const AccordionHeader = forwardRef<AccordionHeaderNativeRef, AccordionHeaderProps>(
  ({ children }, ref): JSX.Element => {
    const styles = memoStyles({
      header: {
        maxWidth: '95%',
        minWidth: '95%',
        width: '95%',
      },
    })

    return (
      <View ref={ref} style={styles.header}>
        {children}
      </View>
    )
  },
)

AccordionHeader.displayName = ComponentName.AccordionHeader

export default AccordionHeader
