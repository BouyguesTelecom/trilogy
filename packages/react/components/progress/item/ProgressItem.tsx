import { ComponentName } from '@/components/enumsComponentsName'
import clsx from 'clsx'
import { forwardRef } from 'react'
import { useTrilogyContext } from '@/context/TrilogyContext'
import { hashClass } from '@/helpers/hashClassesHelpers'
import { getStatusClassName } from '@/objects/facets/Status'
import { is } from '@/services/classify'
import { ProgressItemProps, ProgressItemWebRef } from '@/components/progress/item/ProgressItemProps'

/**
 * ProgressItem Component
 * Segment of a stacked `Progress`.
 * @param children {ReactNode} Content of the segment
 * @param percent {number} Width of the segment in percent (Web: also `aria-valuenow`; Native: animated over one second)
 * @param status {StatusState | StatusStateValues} Status color of the segment (SUCCESS|INFO|WARNING|ERROR). Web: default is the primary color; Native: read by the parent stacked `Progress`, which colors the segment.
 * @param style {Styles} Custom styles. Web: spread on the root element, replacing the computed width style; Native: array of styles applied after the animated width, set by the parent stacked `Progress`.
 * @param accessibilityLabel {string} Accessibility label (Web: `aria-label`)
 * @param id {string} Custom id attribute
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param minPercent {number} Minimum value of the progress bar (`aria-valuemin`). Default: 0.
 * @param maxPercent {number} Maximum value of the progress bar (`aria-valuemax`). Default: 100.
 * @param testId {string} Test id set as `data-testid`
 * @param className {string} Additional CSS classes
 */
const ProgressItem = forwardRef<ProgressItemWebRef, ProgressItemProps>(
  (
    { className, percent, maxPercent = 100, minPercent = 0, status, accessibilityLabel, testId, ...others },
    ref,
  ): JSX.Element => {
    const { styled } = useTrilogyContext()

    const classes = hashClass(
      styled,
      clsx('progress-bar', status && is(getStatusClassName(status)), !status && is('primary'), className),
    )

    return (
      <div
        data-testid={testId}
        ref={ref}
        {...(percent && { style: { width: `${percent}%` } })}
        className={classes}
        role='progressbar'
        aria-valuenow={percent}
        aria-valuemin={minPercent}
        aria-valuemax={maxPercent}
        aria-label={accessibilityLabel}
        {...others}
      />
    )
  },
)

ProgressItem.displayName = ComponentName.ProgressItem
export default ProgressItem
