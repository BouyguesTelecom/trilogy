import { ComponentName } from '@/components/enumsComponentsName'
import { Icon, IconSize } from '@/components/icon'
import { IconName } from '@/components/icon/IconNameEnum'
import { Spacer, SpacerSize } from '@/components/spacer'
import { getColorStyle, TrilogyColor } from '@/objects/facets/Color'
import { isValidElement, useEffect, useRef, useState, JSXElementConstructor, ReactNode, forwardRef } from 'react'
import { Animated, Easing, TouchableWithoutFeedback, View } from 'react-native'
import { memoStyles } from '@/helpers/memoStyles'
import { AccordionItemNativeRef, AccordionItemProps } from '@/components/accordion/item/AccordionItemProps'
import { Theme } from '@/constants/theme'

interface AccordionChild {
  header?: ReactNode
  body?: ReactNode
}

/**
 * AccordionItem Component
 * Collapsible item made of an AccordionHeader and an AccordionBody.
 * @param children {ReactNode | Array<ReactNode>} Item content (AccordionHeader and AccordionBody components)
 * @param disabled {boolean} Prevents opening and click handling, and applies the disabled style
 * @param open {boolean} Open state of the item (Web: `open` attribute of the `<details>`; Native: initial state, kept in sync when it changes)
 * @param onClick {(e: OnClickEvent) => void} Called when the item is clicked or pressed, never when `disabled`
 * @param testId {string} Test id (Web: `data-testid`, takes precedence over `id`; Native: `testID`, used only when `id` is not set)
 * @param id {string} Custom id attribute (Web: `id` of the `<details>`, default is a generated unique id; Native: used as `testID`, takes precedence over `testId`)
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 */
const AccordionItem = forwardRef<AccordionItemNativeRef, AccordionItemProps>(
  ({ open, id, onClick, disabled, children, testId, ...others }, ref): JSX.Element => {
    const [isActive, setIsActive] = useState<boolean>(Boolean(typeof open !== 'undefined' ? open : false))
    const animatedController = useRef(new Animated.Value(0)).current
    const [bodySectionHeight, setBodySectionHeight] = useState<number>(0)
    const [childs, setChilds] = useState<AccordionChild>({
      header: undefined,
      body: undefined,
    })

    const styles = memoStyles({
      item: {
        width: '100%',
        padding: 5,
        borderRadius: Theme.radius.md,
        backgroundColor: disabled ? getColorStyle(TrilogyColor.DISABLED_FADE) : getColorStyle(TrilogyColor.BACKGROUND),
        borderWidth: 1,
        borderColor: (disabled && getColorStyle(TrilogyColor.DISABLED_FADE)) || getColorStyle(TrilogyColor.STROKE_FADE),
      },
      bodyBackground: {
        borderRadius: Theme.radius.md,
        backgroundColor: getColorStyle(TrilogyColor.BACKGROUND),
        overflow: 'hidden',
      },
      titleContainer: {
        minWidth: '100%',
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingLeft: 10,
        paddingRight: 5,
        paddingTop: 5,
        paddingBottom: 5,
        borderColor: getColorStyle(TrilogyColor.BACKGROUND),
      },
      bodyContainer: {
        padding: 10,
        paddingLeft: 10,
        paddingRight: 10,
        position: 'absolute',
        bottom: 0,
        borderRadius: Theme.radius.md,
        left: 0,
        right: 0,
      },
    })

    const bodyHeight = animatedController.interpolate({
      inputRange: [0, 1],
      outputRange: [0, bodySectionHeight],
    })

    const arrowAngle = animatedController.interpolate({
      inputRange: [0, 1],
      outputRange: ['0rad', `${Math.PI}rad`],
    })

    useEffect(() => {
      setIsActive(open || false)
    }, [open])

    const toggleListItem = () => {
      if (isActive) {
        Animated.timing(animatedController, {
          duration: 300,
          toValue: 0,
          easing: Easing.bezier(0.4, 0.0, 0.2, 1),
          useNativeDriver: false,
        }).start()
      } else {
        Animated.timing(animatedController, {
          duration: 300,
          toValue: 1,
          easing: Easing.bezier(0.4, 0.0, 0.2, 1),
          useNativeDriver: false,
        }).start()
      }
      setIsActive(!isActive)
    }

    useEffect(() => {
      open ? animatedController.setValue(1) : animatedController.setValue(0)
    }, [open])

    useEffect(() => {
      const newChilds: AccordionChild = {}
      if (Array.isArray(children)) {
        children.forEach((child) => {
          if (isValidElement(child) && child.type) {
            const childType = child.type as JSXElementConstructor<unknown> & {
              displayName?: string
              render?: { displayName?: string }
            }

            const childName = childType?.displayName || childType?.render?.displayName

            switch (childName) {
              case 'AccordionHeader':
                newChilds.header = child
                break
              case 'AccordionBody':
                newChilds.body = child
                break
              default:
                break
            }
          }
        })
        setChilds(newChilds)
      }
    }, [children])

    return (
      <>
        <View style={styles.item} ref={ref}>
          <TouchableWithoutFeedback
            style={styles.item}
            testID={id || testId || ''}
            onPress={(e: any) => {
              if (!disabled) {
                toggleListItem()
                if (onClick) onClick(e)
              }
            }}
            {...others}
          >
            <View style={styles.titleContainer}>
              {childs.header && <View>{childs.header}</View>}
              <Animated.View style={{ transform: [{ rotateZ: arrowAngle }] }}>
                <Icon
                  name={IconName.ARROW_DOWN}
                  size={IconSize.SMALLER}
                  color={disabled ? TrilogyColor.DISABLED : TrilogyColor.MAIN}
                />
              </Animated.View>
            </View>
          </TouchableWithoutFeedback>
          <Animated.View style={[styles.bodyBackground, { height: bodyHeight }]}>
            <View
              style={styles.bodyContainer}
              onLayout={(e: any) => {
                setBodySectionHeight(e.nativeEvent.layout.height)
              }}
            >
              {childs.body && <View>{childs.body}</View>}
            </View>
          </Animated.View>
        </View>
        <Spacer size={SpacerSize.TWO} />
      </>
    )
  },
)

AccordionItem.displayName = ComponentName.AccordionItem

export default AccordionItem
