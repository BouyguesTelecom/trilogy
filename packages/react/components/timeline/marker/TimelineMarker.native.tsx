import { ComponentName } from '@/components/enumsComponentsName'
import { Icon, IconSize } from '@/components/icon'
import { SpacerSize } from '@/components/spacer'
import { TimelineItemContext } from '@/components/timeline/item/TimelineItem.native'
import { TimelineMarkerNativeRef, TimelineMarkerProps } from '@/components/timeline/marker/TimelineMarkerProps'
import { TimelineHeightContext } from '@/components/timeline/Timeline.native'
import { getColorStyle, TrilogyColor } from '@/objects/facets/Color'
import { useContext, forwardRef } from 'react'
import { View } from 'react-native'
import { Theme } from '@/constants/theme'
import { memoStyles } from '@/helpers/memoStyles'

/**
 * Timeline Marker Component
 * Circular icon marker of a timeline item, whose color follows the item state on Native.
 * @param iconName {IconName} Icon name, for example IconName.CHECK
 * @param accessibilityLabel {string} Accessibility label, not applied: Web forwards it to a div that does not understand it and Native does not read it
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param iconClassname {string} Additional CSS classes for the icon
 * @param id {string} Custom id attribute
 * @param className {string} Additional CSS classes
 * @param testId {string} Test id for test integration (data-testid)
 */
const TimelineMarker = forwardRef<TimelineMarkerNativeRef, TimelineMarkerProps>(
  ({ iconName }, ref): JSX.Element => {
    const { active, done, cancel } = useContext(TimelineItemContext)
    const { height } = useContext(TimelineHeightContext)

    const styles = memoStyles({
      marker: {
        flex: 1,
        alignSelf: 'flex-start',
        flexDirection: 'column',
      },
      divider: {
        borderRadius: Theme.radius.full,
        top: SpacerSize.TWO,
        height: height ? height - 48 : 74,
        borderStyle: 'solid',
        borderLeftWidth: 2,
        marginLeft: 'auto',
        marginRight: 'auto',
        borderColor:
          (active && getColorStyle(TrilogyColor.MAIN)) ||
          (cancel && getColorStyle(TrilogyColor.NEUTRAL)) ||
          (done && getColorStyle(TrilogyColor.MAIN)) ||
          getColorStyle(TrilogyColor.NEUTRAL),
      },
      icon: {
        alignSelf: 'center',
      },
    })

    return (
      <View ref={ref} style={styles.marker}>
        <View style={styles.icon}>
          <Icon
            name={iconName}
            circled
            color={
              (active && TrilogyColor.BACKGROUND) ||
              (cancel && TrilogyColor.NEUTRAL_FADE) ||
              (done && TrilogyColor.BACKGROUND) ||
              TrilogyColor.BACKGROUND
            }
            backgroundColor={
              (active && TrilogyColor.MAIN) ||
              (cancel && TrilogyColor.NEUTRAL) ||
              (done && TrilogyColor.MAIN) ||
              TrilogyColor.NEUTRAL
            }
            size={IconSize.SMALL}
          />
        </View>

        <View style={styles.divider}></View>
      </View>
    )
  },
)

TimelineMarker.displayName = ComponentName.TimelineMarker

export default TimelineMarker
