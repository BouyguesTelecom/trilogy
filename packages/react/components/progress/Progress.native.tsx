import { ComponentName } from '@/components/enumsComponentsName'
import { Text, TextLevels } from '@/components/text'
import { View } from '@/components/view'
import { getColorStyle, TrilogyColor } from '@/objects/facets/Color'
import { getStatusStyle } from '@/objects/facets/Status'
import { useEffect, useRef, cloneElement, forwardRef } from 'react'
import { Animated } from 'react-native'
import { memoStyles } from '@/helpers/memoStyles'
import { ProgressNativeRef, ProgressProps } from '@/components/progress/ProgressProps'

/**
 * Progress Component
 * Progress bar with optional legends, or a stack of `ProgressItem` segments.
 * @param children {ReactNode} `ProgressItem` segments, rendered when `stacked` is set. Native: only an array of children is rendered.
 * @param value {number} Current value, from 0 to `max`. Native: the bar is animated over one second.
 * @param max {number} Maximum value. Default: 100.
 * @param status {StatusState | StatusStateValues} Status color of the bar (SUCCESS|INFO|WARNING|ERROR). Default: the primary color.
 * @param legendStart {string} Legend at the start of the bar. Web: displayed under the bar; Native: displayed with `legendEnd`, and not when `legendCenter` is set.
 * @param legendCenter {string} Legend at the center of the bar, displayed under it
 * @param legendEnd {string} Legend at the end of the bar. Web: displayed under the bar; Native: displayed with `legendStart`, and not when `legendCenter` is set.
 * @param stacked {boolean} Renders `children` as stacked segments instead of a single bar, without legends
 * @param id {string} Custom id attribute (Web: on the `<progress>` element, not applied when `stacked` is set; Native: on the root view)
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param small {boolean} Small progress bar
 * @param testId {string} Test id set as `data-testid`
 * @param className {string} Additional CSS classes
 */
const Progress = forwardRef<ProgressNativeRef, ProgressProps>(
  (
    { children, value, max = 100, status, legendCenter, legendStart, legendEnd, stacked, ...others },
    ref,
  ): JSX.Element => {
    const animation = useRef(new Animated.Value(0)).current

    useEffect(() => {
      if (typeof value === 'number') {
        Animated.timing(animation, {
          toValue: value,
          duration: 1000,
          useNativeDriver: false,
        }).start()
      }
    }, [animation, value])

    const height = 6
    const width = animation.interpolate({
      inputRange: [0, max],
      outputRange: ['0%', `${max}%`],
      extrapolate: 'clamp',
    })

    const styles = memoStyles({
      progress: {
        flexDirection: 'row',
        width: '100%',
        height: height,
        backgroundColor: getColorStyle(TrilogyColor.MAIN_FADE),
        borderRadius: 15,
      },
      percent: {
        alignSelf: 'flex-start',
        height: height,
        backgroundColor: getStatusStyle(status).color,
        borderRadius: 15,
      },
      progressItemFirst: {
        borderTopStartRadius: 6,
        borderBottomLeftRadius: 6,
      },
      progressItemLast: {
        borderTopEndRadius: 6,
        borderBottomRightRadius: 6,
      },
      legendCenter: {
        textAlign: 'center',
        paddingTop: 5,
        fontWeight: '500',
        alignSelf: 'center',
      },
      extremLegend: {
        width: '100%',
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingTop: 5,
        fontWeight: '500',
      },
    })

    if (stacked) {
      return (
        <View style={styles.progress} {...others}>
          {Array.isArray(children) &&
            children.map(

              (child: any, index: number) =>
                (child &&
                  child.type.render.displayName === 'ProgressItem' &&
                  cloneElement(child, {
                    key: index,
                    style: [
                      index === 0 ? styles.progressItemFirst : undefined,
                      index === children.length - 1 ? styles.progressItemLast : undefined,
                      { backgroundColor: getStatusStyle(child.props.status).color, height: height },
                    ],
                  })) ||
                child,
            )}
        </View>
      )
    }

    return (
      <>
        <View ref={ref} style={styles.progress} {...others}>
          <Animated.View style={[styles.percent, { width }]} />
        </View>
        {legendCenter && (
          <Text style={styles.legendCenter} level={TextLevels.THREE}>
            {legendCenter}
          </Text>
        )}
        {legendStart && legendEnd && !legendCenter && (
          <View style={styles.extremLegend}>
            <Text level={TextLevels.THREE}>{legendStart}</Text>
            <Text level={TextLevels.THREE}>{legendEnd}</Text>
          </View>
        )}
      </>
    )
  },
)

Progress.displayName = ComponentName.Progress

export default Progress
