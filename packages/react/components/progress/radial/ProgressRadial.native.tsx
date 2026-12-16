import { ComponentName } from '@/components/enumsComponentsName'
import { Text, TextLevels } from '@/components/text'
import { Title, TitleLevels } from '@/components/title'
import { getAlignStyle } from '@/objects/facets/Alignable'
import { TypographyAlign } from '@/objects/Typography/TypographyAlign'
import { TypographyBold } from '@/objects/Typography/TypographyBold'
import { getColorStyle, TrilogyColor } from '@/objects/facets/Color'
import { forwardRef } from 'react'
import { View } from 'react-native'
import { memoStyles } from '@/helpers/memoStyles'
import { Skeleton } from '@/components/skeleton'
import { ProgressRadialNativeRef, ProgressRadialProps } from '@/components/progress/radial/ProgressRadialProps'
import { AnimatedCircularProgress } from '@/components/progress/radial/react-native-circular-progress'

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
const ProgressRadial = forwardRef<ProgressRadialNativeRef, ProgressRadialProps>(
  (
    {
      children,
      value,
      label,
      description,
      status,
      full,
      disk,
      secondValue,
      secondValueColor,
      align,
      skeleton,
      small,
      ...others
    },
    ref,
  ): JSX.Element => {
    const color = getColorStyle(status || TrilogyColor.MAIN)
    const backgroundColor = getColorStyle(TrilogyColor.MAIN_FADE)
    const percentWidth = value || 0
    const secondFill = secondValue ? { secondFill: secondValue } : null
    const secondFillColor = { secondFillTintColor: getColorStyle(secondValueColor || TrilogyColor.MAIN) }
    const progressRadialWidth = small ? 100 : 124
    const progressRadialSkeletonRadius = small ? 50 : 124

    const styles = memoStyles({
      container: {
        alignSelf: getAlignStyle(align),
      },
      disk: {
        width: progressRadialWidth,
        height: progressRadialWidth,
        borderRadius: 50,
        backgroundColor: color,
      },
      labelDisk: {
        color: getColorStyle(TrilogyColor.FONT),
        textAlign: 'center',
        fontSize: 20,
        fontWeight: '500',
      },
      descriptionDisk: {
        color: getColorStyle(TrilogyColor.FONT),
        textAlign: 'center',
        fontWeight: '400',
      },
      alignCenter: {
        alignItems: 'center',
        justifyContent: 'center',
      },
      skeleton: {
        width: progressRadialWidth,
        height: progressRadialWidth,
        borderRadius: progressRadialSkeletonRadius,
        backgroundColor: getColorStyle(TrilogyColor.DISABLED_FADE),
        overflow: 'hidden',
      },
    })

    const ProgressRadialSkeleton = (): JSX.Element => (
      <Skeleton
        style={styles.skeleton}
        width={progressRadialWidth}
        height={progressRadialWidth}
        borderRadius={progressRadialSkeletonRadius}
      />
    )

    if (skeleton) {
      return <ProgressRadialSkeleton />
    }

    if (disk) {
      return (
        <View ref={ref} style={styles.container}>
          <View style={[styles.disk, styles.alignCenter]} {...others}>
            {label && typeof label.valueOf() === 'string' ? (
              <Text style={styles.labelDisk} level={TextLevels.TWO}>
                {label || ''}
              </Text>
            ) : (
              label
            )}

            {description && typeof description.valueOf() === 'string' ? (
              <Text style={styles.descriptionDisk} level={TextLevels.THREE} typo={TypographyAlign.TEXT_CENTERED}>
                {description || ''}
              </Text>
            ) : (
              description
            )}
          </View>
        </View>
      )
    }

    return (
      <View ref={ref} style={styles.container} {...others}>
        <AnimatedCircularProgress
          size={small ? 90 : 124}
          width={7}
          fill={!full ? percentWidth : 100}
          tintColor={color}
          backgroundColor={backgroundColor}
          rotation={0}
          {...secondFill}
          {...secondFillColor}
        >
          {() => (
            <View style={styles.alignCenter}>
              {label && typeof label.valueOf() === 'string' && small && (
                <Text
                  level={TextLevels.TWO}
                  typo={[TypographyAlign.TEXT_CENTERED, TypographyBold.TEXT_WEIGHT_SEMIBOLD]}
                >
                  {label || ''}
                </Text>
              )}

              {label && typeof label.valueOf() === 'string' && !small && (
                <Title level={TitleLevels.THREE} typo={[TypographyAlign.TEXT_CENTERED]}>
                  {label || ''}
                </Title>
              )}

              {label && typeof label.valueOf() !== 'string' && <View>{label}</View>}

              {description && typeof description.valueOf() === 'string' ? (
                <Text level={small ? TextLevels.FOUR : TextLevels.ONE} typo={[TypographyAlign.TEXT_CENTERED]}>
                  {description || ''}
                </Text>
              ) : (
                <View>{description || children}</View>
              )}
            </View>
          )}
        </AnimatedCircularProgress>
      </View>
    )
  },
)

ProgressRadial.displayName = ComponentName.ProgressRadial

export default ProgressRadial
