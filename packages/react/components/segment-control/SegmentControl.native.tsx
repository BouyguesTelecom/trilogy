import { ComponentName } from '@/components/enumsComponentsName'
import { Text, TextLevels } from '@/components/text'
import { View } from '@/components/view'
import { getColorStyle, TrilogyColor } from '@/objects/facets/Color'
import { useState, MouseEvent as ReactMouseEvent, ReactNode, cloneElement, forwardRef } from 'react'
import { Theme } from '@/constants/theme'
import {} from 'react-native'
import { memoStyles } from '@/helpers/memoStyles'
import SegmentedControlItem from '@/components/segment-control/item'
import { SegmentControlNativeRef, SegmentControlProps } from '@/components/segment-control/SegmentControlProps'

/**
 * SegmentControl Component
 * Group of mutually exclusive segments, one of them being active.
 * @param children {ReactNode} SegmentControlItem elements (or strings); Native renders only the first 5
 * @param activeIndex {number} Index of the initially active segment. Default: 0
 * @param onClick {ClickEvent} Called with the click event when a segment is clicked
 * @param id {string} Id set on the root element (on the inner container on Native)
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param align {AlignableProps['align']} Horizontal alignment of the segments (START|CENTER|END, or the deprecated ALIGNED_ values)
 * @param className {string} Additional CSS classes applied on the root element
 * @param testId {string} Test id set as `data-testid` on the root element
 */
const SegmentControl = forwardRef<SegmentControlNativeRef, SegmentControlProps>(
  ({ children, onClick, activeIndex, ...others }, ref): JSX.Element => {
    const [activateIndex, setActivateIndex] = useState(activeIndex || 0)

    const isActive = (index: number, childPropsActive: ReactNode) => {
      if (typeof childPropsActive !== 'undefined' && !activateIndex) {
        return childPropsActive
      }
      if (index === activateIndex) {
        return true
      }
    }

    const toggleActive = (e: ReactMouseEvent, index: number) => {
      setActivateIndex(index)
      if (onClick) {
        onClick(e)
      }
    }

    const styles = memoStyles({
      padding: {
        paddingLeft: 10,
        paddingRight: 10,
      },
      segmentedControl: {
        flexDirection: 'row',
        width: '100%',
        backgroundColor: getColorStyle(TrilogyColor.BACKGROUND),
        borderRadius: Theme.radius.sm,
        padding: 4,
        paddingRight: -4,
        borderWidth: 1,
        borderColor: getColorStyle(TrilogyColor.NEUTRAL),
      },
    })

    return (
      <View ref={ref} style={styles.padding}>
        <View style={styles.segmentedControl} {...others}>
          {children &&
            Array.isArray(children) &&
            children.map((child: any, index: number) => {
              const props = {
                active: Boolean(isActive(index, child.props.active)) || false,
                disabled: child.props.disabled,
                key: index,
                tabIndex: index,
                onClick: (event: ReactMouseEvent) => {
                  toggleActive(event, index)
                  if (child) {
                    if (child.props.onClick) {
                      child.props.onClick(event)
                    }
                  }
                },
              }
              if (index < 5) {
                return typeof child.valueOf() === 'string' ? (
                  <SegmentedControlItem
                    disabled={props.disabled}
                    active={props.active}
                    onClick={(e: unknown) => onClick?.(e)}
                  >
                    <Text level={TextLevels.ONE}>{String(child)}</Text>
                  </SegmentedControlItem>
                ) : (
                  cloneElement(child, props)
                )
              }
            })}
        </View>
      </View>
    )
  },
)

SegmentControl.displayName = ComponentName.SegmentControl

export default SegmentControl
