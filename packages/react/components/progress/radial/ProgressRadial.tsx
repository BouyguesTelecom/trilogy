import { useEffect, useRef, useState, forwardRef } from 'react'
import clsx from 'clsx'
import { ProgressRadialProps, ProgressRadialRef } from '@/components/progress/radial/ProgressRadialProps'
import { is } from '@/services/classify'
import { hashClass } from '@/helpers/hashClassesHelpers'
import { useTrilogyContext } from '@/context/TrilogyContext'
import { Title, TitleLevels } from '@/components/title'
import { Text, TextLevels } from '@/components/text'
import { getColorStyle } from '@/objects/facets/Color'
import { ComponentName } from '@/components/enumsComponentsName'

/**
 * ProgressRadial Component
 * Circular progress indicator with a label and a description at its center.
 * @param label {string | ReactNode} Main text at the center of the indicator
 * @param description {string | ReactNode} Secondary text at the center of the indicator
 * @param children {ReactNode} Custom center content. Web: only when neither `label` nor `description` is set; Native: only when `description` is not set, and not with `disk`.
 * @param value {number} Progress percent (0-100). Web: default 0, animated.
 * @param secondValue {number} Second progress percent drawn after `value` (dual progress). Web: default 0.
 * @param skeleton {boolean} Displays a loading placeholder instead of the progress
 * @param small {boolean} Displays a smaller progress radial
 * @param id {string} Custom id attribute (Native: not applied with `skeleton`)
 * @param valueColor {TrilogyColor | TrilogyColorValues} No effect: not read by the component
 * @param verticalAlign {Alignable | AlignableValues | Align | AlignValues} No effect: not read by the component
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param testId {string} Test id set as `data-testid`
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * @param status {StatusState | StatusStateValues} Color of the progress (SUCCESS|INFO|WARNING|ERROR). Default: the main color.
 * @param secondValueColor {TrilogyColor | TrilogyColorValues} Color of the second progress. Default: the main color.
 * @param full {boolean} Draws the progress at 100%, whatever `value`
 * @param disk {boolean} Displays a filled disk with the label and description instead of a ring (`value` is not drawn)
 * @param align {Alignable | AlignableValues | Align | AlignValues} Horizontal alignment (ALIGNED_START|START|ALIGNED_CENTER|CENTER|ALIGNED_END|END). Default: start.
 */
const ProgressRadial = forwardRef<ProgressRadialRef, ProgressRadialProps>(({
  children,
  value = 0,
  secondValue = 0,
  label,
  description,
  skeleton,
  className,
  id,
  small,
  testId,
  ...others
}, ref): JSX.Element => {
  const { styled } = useTrilogyContext()
  const [firstProgressCurrentValue, setFirstProgressCurrentValue] = useState(0)
  const [secondProgressCurrentValue, setSecondProgressCurrentValue] = useState(0)

  const classes = hashClass(styled, clsx('progress-radial', skeleton && is('loading'), small && is('small'), className))
  const classesContent = hashClass(styled, clsx('progress-radial-content'))
  const progressRadialRef = useRef<HTMLDivElement>(null)

  // Function to update the background style based on the current progress
  const updateBackgroundStyle = (firstValue: number, secondValue: number) => {
    const progressRadial = progressRadialRef.current
    if (!progressRadial) {
      return
    }

    const firstProgressDegree = (360 * firstValue) / 100
    const secondProgressDegree = (360 * secondValue) / 100

    // Ensure the second progress starts where the first ends
    const secondProgressStartDegree = firstProgressDegree

    let styleBackground
    styleBackground = `radial-gradient(circle at center, white 58%, transparent 58.1%),`
    styleBackground += `conic-gradient(#0C7B91 0 ${firstProgressDegree}deg, ${getColorStyle(
      'MAIN',
    )} ${secondProgressStartDegree}deg ${secondProgressStartDegree + secondProgressDegree}deg, ${getColorStyle('MAIN_FADE',)} ${
      secondProgressStartDegree + secondProgressDegree
    }deg 360deg)`
    progressRadial.style.background = styleBackground
  }

  useEffect(() => {
    let animationFrameId: number

    // Reset the current values whenever the provided percent or secondPercent change
    setFirstProgressCurrentValue(0)
    setSecondProgressCurrentValue(0)
    updateBackgroundStyle(value, secondValue) // if percent or secondPercent are 0, update immediately

    const frame = () => {
      setFirstProgressCurrentValue((currentValue) => {
        return currentValue < value ? currentValue + 1 : currentValue
      })
      setSecondProgressCurrentValue((currentValue) => {
        return currentValue < secondValue ? currentValue + 1 : currentValue
      })
      animationFrameId = requestAnimationFrame(frame)
    }

    animationFrameId = requestAnimationFrame(frame)

    // Cleanup
    return () => cancelAnimationFrame(animationFrameId)
  }, [value, secondValue])

  useEffect(() => {
    updateBackgroundStyle(firstProgressCurrentValue, secondProgressCurrentValue)
  }, [firstProgressCurrentValue, secondProgressCurrentValue])

  return (
    <div id={id} data-testid={testId} {...others} className={classes} ref={progressRadialRef}>
      <div ref={ref} className={classesContent}>
        {label && (
          <Title level={TitleLevels.TWO} marginless className='progress-radial-content-label'>
            {label}
          </Title>
        )}
        {description && (
          <Text level={TextLevels.ONE} marginless className='progress-radial-content-description'>
            {description}
          </Text>
        )}
        {!label && !description && children}
      </div>
    </div>
  )
})

ProgressRadial.displayName = ComponentName.ProgressRadial
export default ProgressRadial
