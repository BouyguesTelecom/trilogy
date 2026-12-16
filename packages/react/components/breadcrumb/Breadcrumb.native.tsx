import { ComponentName } from '@/components/enumsComponentsName'
import { Icon } from '@/components/icon'
import { Children, cloneElement, forwardRef, useMemo } from 'react'
import { StyleSheet, View } from 'react-native'
import { BreadcrumbNativeRef, BreadcrumbProps } from '@/components/breadcrumb/BreadcrumbProps'

/**
 * Breadcrumb Component
 * Navigation trail made of BreadcrumbItem components.
 * @param children {ReactNode} Breadcrumb items (BreadcrumbItem components). Native: an arrow icon is inserted between items when `children` is an array
 * @param testId {string} Test id (`data-testid` on Web, `testID` on Native)
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param id {string} Custom id attribute
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * @param accessibilityLabel {string} Accessibility label of the view
 */
const Breadcrumb = forwardRef<BreadcrumbNativeRef, BreadcrumbProps>(
  ({ children, testId, ...others }, ref): JSX.Element => {
    const { containerStyle } = useMemo(
      () =>
        StyleSheet.create({
          containerStyle: {
            flexDirection: 'row',
            flexWrap: 'wrap',
          },
        }),
      [],
    )

    return (
      <View testID={testId} style={[containerStyle]} ref={ref} {...others}>
        {Array.isArray(children)
          ? Children.map(children, (child, index) => (
              <>
                {cloneElement(child)}
                {index != children.length - 1 && <Icon size='smaller' name='tri-arrow-right' align='ALIGNED_CENTER' />}
              </>
            ))
          : children}
      </View>
    )
  },
)

Breadcrumb.displayName = ComponentName.Breadcrumb

export default Breadcrumb
