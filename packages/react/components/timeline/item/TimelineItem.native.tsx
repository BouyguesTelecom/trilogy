import { ComponentName } from '@/components/enumsComponentsName'
import { TimelineItemNativeRef, TimelineItemProps } from '@/components/timeline/item/TimelineItemProps'
import { TimelineHeightContext } from '@/components/timeline/Timeline.native'
import { createContext, useContext, forwardRef } from 'react'
import { View } from 'react-native'
import { memoStyles } from '@/helpers/memoStyles'

export const TimelineItemContext = createContext({ done: false, active: false, cancel: false })

/**
 * Timeline Item Component
 * Single step of a timeline, with a done, active or cancel state.
 * @param children {ReactNode} Item content
 * @param done {boolean} Marks the item as done
 * @param active {boolean} Marks the item as active
 * @param cancel {boolean} Marks the item as cancelled
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param id {string} Custom id attribute
 * @param className {string} Additional CSS classes
 * @param testId {string} Test id for test integration (data-testid)
 */
const TimelineItem = forwardRef<TimelineItemNativeRef, TimelineItemProps>(
  ({ children, done, active, cancel }, ref): JSX.Element => {
    const { height, setHeight } = useContext(TimelineHeightContext)

    const styles = memoStyles({
      item: {
        width: '100%',
        flexDirection: 'row',
        justifyContent: 'space-around',
        height: height != 0 ? height - 8 : undefined,
        marginBottom: 8,
      },
    })

    return (
      <TimelineItemContext.Provider value={{ done: done || false, active: active || false, cancel: cancel || false }}>
        <View
          ref={ref}
          onLayout={(event) => {
            const { height: heightView } = event.nativeEvent.layout
            setHeight((prev) => {
              if (prev < heightView) return heightView
              return prev
            })
          }}
          style={styles.item}
        >
          {children}
        </View>
      </TimelineItemContext.Provider>
    )
  },
)

TimelineItem.displayName = ComponentName.TimelineItem

export default TimelineItem
