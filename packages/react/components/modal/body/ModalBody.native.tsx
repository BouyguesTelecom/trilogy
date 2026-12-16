import { ComponentName } from '@/components/enumsComponentsName'
import { isIOS } from '@/helpers/device.native'
import { getColorStyle, TrilogyColor } from '@/objects/facets/Color'
import { forwardRef, useContext } from 'react'
import { ScrollView, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { ModalContext } from '@/components/modal/context/ModalContext'
import { ModalBodyNativeRef, ModalBodyProps } from '@/components/modal/body/ModalBodyProps'

/**
 * ModalBody Component
 * Main content area of a Modal. Native: scrollable.
 * @param children {ReactNode} Body content
 * @param id {string} Custom id attribute
 * @param testId {string} Test id (`data-testid` on Web, `testID` on Native)
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 */
const ModalBody = forwardRef<ModalBodyNativeRef, ModalBodyProps>(({ children, testId, ...others }, ref): JSX.Element => {
  const { handleOnScroll, scrollViewRef, isFooter } = useContext(ModalContext)
  const insets = useSafeAreaInsets()
  const defaultBottom = isIOS ? 40 : 16
  const bottomPadding = isFooter ? 8 : isIOS ? Math.max(defaultBottom, insets.bottom) : defaultBottom

  return (
    <ScrollView
      ref={scrollViewRef}
      scrollEventThrottle={16}
      onScroll={handleOnScroll}
      showsVerticalScrollIndicator={false}
    >
      <View
        ref={ref}
        style={[
          {
            backgroundColor: getColorStyle(TrilogyColor.BACKGROUND),
            paddingTop: 8,
            paddingBottom: bottomPadding,
          },
        ]}
        testID={testId}
        {...others}
      >
        {children}
      </View>
    </ScrollView>
  )
})

ModalBody.displayName = ComponentName.ModalBody

export default ModalBody
