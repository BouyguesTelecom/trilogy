import { forwardRef } from 'react'
import { PopoverNativeRef, PopoverProps } from '@/components/popover/PopoverProps'
import { ComponentName } from '@/components/enumsComponentsName'
import { View } from 'react-native'
import { memoStyles } from '@/helpers/memoStyles'
import { getColorStyle, TrilogyColor } from '@/objects/facets/Color'
import { PopoverDirection } from '@/components/popover/PopoverEnum'
import { Theme } from '@/constants/theme'

/**
 * Popover Component
 * Bubble with an arrow, shown around its content when active.
 * @param children {ReactNode} Popover content
 * @param direction {PopoverDirection | PopoverDirectionValues} Side of the popover (BOTTOM|LEFT|RIGHT). Web: `is-<direction>` class; Native: side of the content where the arrow is drawn, above the content when not set.
 * @param active {boolean} Shows the popover. Web: `is-active` class; Native: draws the arrow, default: false.
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param trigger {ReactNode} Element rendered before the popover content
 * @param arrowPosition {PopoverArrowPosition | PopoverArrowPositionValues} Position of the arrow along the popover (START|END)
 * @param accessibilityLabel {string} No effect: forwarded to the `<span>` root, which does not use it
 * @param testId {string} Test id set as `data-testid`
 * @param id {string} Custom id attribute
 * @param className {string} Additional CSS classes
 */
const Popover = forwardRef<PopoverNativeRef, PopoverProps>(
  ({ children, active = false, direction }, ref): JSX.Element => {
    const styles = memoStyles({
      container: {
        alignItems: 'center',
      },
      popover: {
        minWidth: 50,
        minHeight: 30,
        backgroundColor: getColorStyle(TrilogyColor.MAIN),
        borderRadius: Theme.radius.md,
        justifyContent: 'center',
        padding: 5,
      },
      arrow: {
        width: 10,
        height: 10,
      },
      arrowBottom: {
        borderTopColor: getColorStyle(TrilogyColor.MAIN),
        borderTopWidth: 10,
        borderLeftWidth: 10,
        borderRightWidth: 10,
        borderLeftColor: 'transparent',
        borderRightColor: 'transparent',
      },
      arrowTop: {
        borderBottomColor: getColorStyle(TrilogyColor.MAIN),
        borderBottomWidth: 10,
        borderLeftWidth: 10,
        borderRightWidth: 10,
        borderLeftColor: 'transparent',
        borderRightColor: 'transparent',
      },
      arrowLeft: {
        borderTopWidth: 8,
        borderBottomWidth: 8,
        borderLeftWidth: 0,
        borderRightWidth: 8,
        borderTopColor: 'transparent',
        borderBottomColor: 'transparent',
        borderLeftColor: 'transparent',
        borderRightColor: getColorStyle(TrilogyColor.MAIN),
      },
      arrowRight: {
        borderTopWidth: 8,
        borderBottomWidth: 8,
        borderLeftWidth: 8,
        borderRightWidth: 0,
        borderTopColor: 'transparent',
        borderBottomColor: 'transparent',
        borderLeftColor: getColorStyle(TrilogyColor.MAIN),
        borderRightColor: 'transparent',
      },
    })

    if (active && (direction === PopoverDirection.LEFT || direction === PopoverDirection.RIGHT)) {
      return (
        <View
          ref={ref}
          style={{
            flexDirection: 'row',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          {direction === PopoverDirection.RIGHT && (
            <>
              {children}
              <View style={active ? [styles.arrow, styles.arrowLeft] : {}} />
            </>
          )}
          {direction === PopoverDirection.LEFT && (
            <>
              <View style={active ? [styles.arrow, styles.arrowRight] : {}} />
              {children}
            </>
          )}
        </View>
      )
    }

    if (active && (direction === PopoverDirection.BOTTOM || !direction)) {
      return (
        <View ref={ref}>
          {direction === PopoverDirection.BOTTOM && <View>{children}</View>}
          <View style={styles.container}>
            {direction === PopoverDirection.BOTTOM && <View style={active ? [styles.arrow, styles.arrowTop] : {}} />}
            {!direction && <View style={active ? [styles.arrow, styles.arrowBottom] : {}} />}
          </View>
          {!direction && <View>{children}</View>}
        </View>
      )
    }

    return <View ref={ref}>{children}</View>
  },
)

Popover.displayName = ComponentName.Popover

export default Popover
