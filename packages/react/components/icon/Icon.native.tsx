import { ComponentName } from '@/components/enumsComponentsName'
import { IconSize } from '@/components/icon/IconEnum'
import { IconNativeRef, IconProps } from '@/components/icon/IconProps'
import { StatesContext } from '@/context/providerStates'
import { TrilogyThemeContext } from '@/context/providerTheme.native'
import { isIOS } from '@/helpers/device.native'
import { getAlignStyle } from '@/objects/facets/Alignable'
import { getColorStyle, TrilogyColor, TrilogyColorValues } from '@/objects/facets/Color'
import { useContext, ComponentType, forwardRef } from 'react'
import { TouchableOpacity, View } from 'react-native'
import { memoStyles } from '@/helpers/memoStyles'
import { Skeleton } from '@/components/skeleton'

const resolveSvg = (mod: unknown): ComponentType<Record<string, unknown>> => {
  const asModule = mod as { __esModule?: boolean; default?: ComponentType<Record<string, unknown>> }
  return (asModule && asModule.__esModule ? asModule.default : mod) as ComponentType<Record<string, unknown>>
}

/**
 * Icon Component
 * Displays a Trilogy icon, optionally circled, stretched, colored, clickable or as a loading skeleton.
 * @param name {IconName | IconNameValues} Icon name
 * @param size {IconSize | IconSizeValues} Icon size (SMALLER|SMALL|MEDIUM|LARGE|HUGE). Native: SMALLER=16, SMALL=20, MEDIUM=30, LARGE=44, HUGE=66, default SMALL.
 * @param color {IconColor | IconColorValues | TrilogyColor | TrilogyColorValues | string} Icon color (IconColor: SUCCESS|ERROR|INFO|WARNING|MAIN|BACKGROUND|ACCENT|NEUTRAL|WHITE|GREY) or a Trilogy color. Native default: `BACKGROUND` when inverted by a parent, `MAIN` otherwise.
 * @param circled {boolean} Displays the icon on a circular background (`MAIN` unless `backgroundColor` is set)
 * @param backgroundColor {TrilogyColor | TrilogyColorValues} Background color. Native: only applied when `circled`.
 * @param stretched {boolean} Displays the icon in a stretched (skewed) shape. Native: ignored when `circled` is set, no stretched shape is rendered.
 * @param skeleton {boolean} Displays a loading placeholder instead of the icon
 * @param align {Alignable | AlignableValues | Align | AlignValues} Aligns the icon in its container (CENTER|START|END, plus deprecated ALIGNED_* values). Native: STRETCH falls back to START.
 * @param onClick {(e?: OnClickEvent) => void} Called on click (press on Native)
 * @param testId {string} Test id (`data-testid` on Web, `testID` on Native)
 * @param stacked {boolean} Declared by `Stacked` but not read by Icon: no effect.
 * @param id {string} Custom id attribute. Native: only applied to the plain icon (not circled, stretched or skeleton).
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * @param accessibilityLabel {string} Accessibility label, applied only to the plain icon (not circled, stretched or skeleton)
 */
const Icon = forwardRef<IconNativeRef, IconProps>(
  (
    { size, name, circled, stretched, color, backgroundColor, onClick, align, skeleton, testId, ...others },
    ref,
  ): JSX.Element => {
    const {
      theme: { icons },
    } = useContext(TrilogyThemeContext)

    const statesContext = useContext(StatesContext)
    const style = {}

    const defaultSize =
      (size === IconSize.HUGE && 66) ||
      (size === IconSize.LARGE && 44) ||
      (size === IconSize.MEDIUM && 30) ||
      (size === IconSize.SMALL && 20) ||
      (size === IconSize.SMALLER && 16) ||
      20

    const iconColor =
      (color && getColorStyle(color as TrilogyColor | TrilogyColorValues)) ||
      (statesContext.inverted && getColorStyle(TrilogyColor.BACKGROUND)) ||
      getColorStyle(TrilogyColor.MAIN)

    const background =
      (backgroundColor && getColorStyle(backgroundColor)) || (circled && getColorStyle(TrilogyColor.MAIN)) || ''

    const iconSkeletonRadius =
      (size === IconSize.HUGE && 50) ||
      (size === IconSize.LARGE && 35) ||
      (size === IconSize.MEDIUM && 25) ||
      (size === IconSize.SMALL && 15) ||
      (size === IconSize.SMALLER && 10) ||
      15

    const circledWidth =
      (size === IconSize.HUGE && 99) ||
      (size === IconSize.LARGE && 66) ||
      (size === IconSize.MEDIUM && 48) ||
      (size === IconSize.SMALL && 32) ||
      (size === IconSize.SMALLER && 38) ||
      32

    const styles = memoStyles({
      rootView: {
        alignSelf: getAlignStyle(align),
      },
      iconCircled: {
        alignSelf: 'center',
        justifyContent: 'center',
        alignItems: 'center',
      },
      icon: {
        transform: isIOS ? (stretched && [{ skewX: '20deg' }]) || [{ skewX: '0deg' }] : [],
      },
      iconContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        width: defaultSize,
        height: defaultSize,
      },
      stretched: {
        justifyContent: 'center',
        alignItems: 'center',
        width: circledWidth + 15,
        height: circledWidth,
        backgroundColor: iconColor,
        borderTopRightRadius: 10,
        transform: isIOS ? (stretched && [{ skewX: '-20deg' }]) || [{ skewX: '0deg' }] : [],
      },
      skeleton: {
        width: circledWidth,
        height: circledWidth,
        borderRadius: iconSkeletonRadius,
        backgroundColor: getColorStyle(TrilogyColor.NEUTRAL_FADE),
        overflow: 'hidden',
      },
      circled: {
        width: circledWidth,
        height: circledWidth,
        borderRadius: circledWidth,
        backgroundColor: background,
        alignItems: 'center',
        justifyContent: 'center',
      },
    })

    const IconSkeleton = (): JSX.Element => (
      <Skeleton
        style={styles.skeleton}
        width={circledWidth}
        height={circledWidth}
        borderRadius={iconSkeletonRadius}
        testID='skeleton-id'
      />
    )

    if (skeleton) {
      return <IconSkeleton />
    }

    let iconView: JSX.Element = <View></View>

    if (name && icons) {
      const iconKey = name.toString().replace('tri-picto-', '').replace('tri-', '')
      const SvgComponent = resolveSvg(icons[iconKey])
      if (SvgComponent) {
        if (stretched && !circled) {
        iconView = (
          <View style={styles.stretched} testID={`${testId}-stretched`}>
            <SvgComponent
              style={[styles.iconCircled, styles.icon]}
              width={defaultSize}
              height={defaultSize}
              color={getColorStyle(TrilogyColor.BACKGROUND)}
            />
          </View>
        )
      } else if (circled) {
        iconView = (
          <View style={styles.circled} testID={`${testId}-circled`}>
            <SvgComponent
              style={[styles.iconCircled, styles.icon]}
              width={defaultSize}
              height={defaultSize}
              color={iconColor}
            />
          </View>
        )
      } else {
        iconView = (
          <View style={styles.iconContainer} {...others}>
            <SvgComponent
              style={[styles.icon, style]}
              width={defaultSize}
              height={defaultSize}
              color={iconColor}
            />
          </View>
        )
        }
      }
    }

    return onClick ? (
      <View style={styles.rootView} testID={testId} ref={ref}>
        <TouchableOpacity
          style={{ width: '100%' }}
          onPress={onClick}
          activeOpacity={0.85}
          testID={`${testId}-pressable`}
        >
          {iconView}
        </TouchableOpacity>
      </View>
    ) : (
      <View style={styles.rootView} testID={testId} ref={ref}>
        {iconView}
      </View>
    )
  },
)

Icon.displayName = ComponentName.Icon

export default Icon
