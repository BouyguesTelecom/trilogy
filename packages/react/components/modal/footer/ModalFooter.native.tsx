import { ComponentName } from '@/components/enumsComponentsName'
import { Title, TitleLevels } from '@/components/title'
import { isIOS } from '@/helpers/device.native'
import { getColorStyle, TrilogyColor } from '@/objects/facets/Color'
import { forwardRef, useContext, useEffect } from 'react'
import { View } from 'react-native'
import { memoStyles } from '@/helpers/memoStyles'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { ModalContext } from '@/components/modal/context'
import { ModalFooterProps, ModalFooterNativeRef } from '@/components/modal/footer/ModalFooterProps'

/**
 * ModalFooter Component
 * Footer of a Modal, usually holding the actions. Native: a string child is rendered as a centered title.
 * @param children {ReactNode} Footer content
 * @param id {string} Custom id attribute
 * @param testId {string} Test id (`data-testid` on Web, `testID` on Native)
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 */
const ModalFooter = forwardRef<ModalFooterNativeRef, ModalFooterProps>(({ children, testId, ...others }, ref): JSX.Element => {
  const { setIsFooter } = useContext(ModalContext)
  const insets = useSafeAreaInsets()
  const bottomPadding = isIOS ? Math.max(40, insets.bottom) : 18

  useEffect(() => {
    setIsFooter(true)

    return () => {
      setIsFooter(false)
    }
  }, [])

  return (
    <View ref={ref} style={[styles.container, { paddingBottom: bottomPadding }]} testID={testId} {...others}>
      <View style={[{ backgroundColor: getColorStyle(TrilogyColor.BACKGROUND) }]}>
        {(typeof children === 'string' && (
          <Title level={TitleLevels.THREE} style={styles.title}>
            {children}
          </Title>
        )) ||
          children}
      </View>
    </View>
  )
})

ModalFooter.displayName = ComponentName.ModalFooter

export default ModalFooter

const styles = memoStyles({
  container: {
    paddingBottom: isIOS ? 40 : 18,
    paddingTop: 16,
  },
  title: { width: '100%', textAlign: 'center' },
})
