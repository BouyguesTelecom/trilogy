import { AccordionNativeRef, AccordionProps } from '@/components/accordion/AccordionProps'
import { ComponentName } from '@/components/enumsComponentsName'
import { forwardRef } from 'react'
import { View } from 'react-native'
import { memoStyles } from '@/helpers/memoStyles'
import { Theme } from '@/constants/theme'

/**
 * Accordion Component
 * Container that groups AccordionItem components.
 * @param children {ReactNode} Accordion items (AccordionItem components)
 * @param testId {string} Test id (`data-testid` on Web, `testID` on Native)
 * @param id {string} Custom id attribute (`id` of the root `<div>` on Web, `id` of the root `View` on Native)
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 */
const Accordion = forwardRef<AccordionNativeRef, AccordionProps>(({ testId, ...others }, ref): JSX.Element => {
  const styles = memoStyles({
    accordion: {
      width: '100%',
      minHeight: 10,
      borderRadius: Theme.radius.md,
    },
  })

  return <View ref={ref} testID={testId} style={styles.accordion} {...others} />
})

Accordion.displayName = ComponentName.Accordion
export default Accordion
