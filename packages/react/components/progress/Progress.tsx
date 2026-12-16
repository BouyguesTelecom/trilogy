import { Text } from '@/components/text'
import { useTrilogyContext } from '@/context/TrilogyContext'
import { hashClass } from '@/helpers/hashClassesHelpers'
import { getStatusClassName } from '@/objects/facets/Status'
import { is } from '@/services/classify'
import clsx from 'clsx'
import { forwardRef } from 'react'
import { ComponentName } from '@/components/enumsComponentsName'
import { ProgressProps, ProgressRef } from '@/components/progress/ProgressProps'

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
const Progress = forwardRef<ProgressRef, ProgressProps>(
  (
    {
      children,
      className,
      id,
      value,
      max = 100,
      status,
      small,
      legendStart,
      legendCenter,
      legendEnd,
      stacked,
      testId,
      ...others
    },
    ref,
  ) => {
    const { styled } = useTrilogyContext()

    const classes = hashClass(
      styled,
      clsx(
        'progress',
        status && is(getStatusClassName(status)),
        !status && is('primary'),
        small && is('small'),
        className,
      ),
    )

    const stackedClasses = hashClass(styled, clsx('progress', stacked && is('stacked'), className))
    const progressContainerClasses = hashClass(styled, clsx('progress-container'))
    const progressLegendsClasses = hashClass(styled, clsx('progress-legends'))
    const progresslegendStartClasses = hashClass(styled, clsx('progress-legend-start'))
    const progresslegendCenterClasses = hashClass(styled, clsx('progress-legend-center'))
    const progresslegendEndClasses = hashClass(styled, clsx('progress-legend-end'))

    if (children && stacked) {
      return (
        <div className={stackedClasses} data-testid={testId} {...others}>
          {children}
        </div>
      )
    }

    return (
      <div ref={ref} className={progressContainerClasses}>
        <progress id={id} className={classes} value={value} max={max} data-testid={testId} {...others}>
          {value}
        </progress>
        {(legendStart || legendCenter || legendEnd) && (
          <div className={progressLegendsClasses}>
            {legendStart && (
              <div className={progresslegendStartClasses}>
                <Text>{legendStart}</Text>
              </div>
            )}
            {legendCenter && (
              <div className={progresslegendCenterClasses}>
                <Text>{legendCenter}</Text>
              </div>
            )}
            {legendEnd && (
              <div className={progresslegendEndClasses}>
                <Text>{legendEnd}</Text>
              </div>
            )}
          </div>
        )}
      </div>
    )
  },
)

Progress.displayName = ComponentName.Progress
export default Progress
