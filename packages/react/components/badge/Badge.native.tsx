import { BadgePositionEnum } from '@/components/badge/BadgeEnum'
import { BadgeNativeRef, BadgeProps } from '@/components/badge/BadgeProps'
import { ComponentName } from '@/components/enumsComponentsName'
import { Icon, IconColor, IconName, IconSize } from '@/components/icon'
import { StatusState } from '@/objects/facets/Status'
import { getColorStyle, TrilogyColor } from '@/objects/facets/Color'
import { forwardRef } from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { memoStyles } from '@/helpers/memoStyles'
import { Theme } from '@/constants/theme'

/**
 * Badge Component
 * Small counter, label, or status marker, optionally attached to another element.
 * @param children {ReactNode} Content the badge is attached to (e.g. Icon). Native: rendered only with `status`, or without `label` and `onClick`
 * @param label {string | number} Text shown in the badge. Not shown when `status` is set
 * @param inverted {boolean} Inverted style (Web: `is-inverted` class; Native: background color and text color swapped)
 * @param status {StatusState | StatusStateValues} Shows a status icon instead of the label badge (INFO|SUCCESS|WARNING|ERROR)
 * @param variant {BadgeVariant | BadgeVariantValues} Color variant (SUCCESS|INFO|WARNING|ERROR|MAIN|ACCENT). Default (Native): MAIN
 * @param position {BadgePositionEnum | BadgePositionValues} Position relative to the parent element (top-left|top-right|bottom-left|bottom-right). Native: only used with `status`, default top-left
 * @param onClick {(e?: OnClickEvent) => void} Called when the badge is clicked or pressed. Not called when `status` is set. Web: also stops event propagation
 * @param testId {string} Test id (Web: `data-testid` on the badge, or on its container when `children` is set; Native: `testID`, only applied when `onClick` is set)
 * @param id {string} Custom id attribute
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * @param accessibilityLabel {string} Accessibility label
 */
const Badge = forwardRef<BadgeNativeRef, BadgeProps>(
  ({ children, label, onClick, testId, variant, inverted, position, status, ...others }, ref): JSX.Element => {
    const badgeColor = getColorStyle(variant || TrilogyColor.MAIN)
    const textColor = getColorStyle(TrilogyColor.BACKGROUND)

    const styles = memoStyles({
      container: {
        flexDirection: 'row',
      },
      badge: {
        alignSelf: 'baseline',
        minWidth: label ? 20 : 10,
        height: label ? 20 : 10,
        backgroundColor: !inverted ? badgeColor : getColorStyle(TrilogyColor.BACKGROUND),
        borderRadius: Theme.radius.full,
        justifyContent: 'center',
        alignItems: 'center',
      },
      text: {
        color: !inverted ? textColor : getColorStyle(variant || TrilogyColor.MAIN),
        fontSize: 10,
      },
      textContent: {
        fontSize: 15,
        marginRight: 5,
        marginLeft: 5,
        color: getColorStyle(TrilogyColor.MAIN),
      },
      iconStatus: {
        position: 'absolute',
        zIndex: 1000,
        backgroundColor: 'white',
        width: 16,
        minHeight: 16,
        borderRadius: Theme.radius.full,
      },
      iconStatusPositionTopLeft: {
        top: -4,
        left: -4,
      },
      iconStatusPositionTopRight: {
        top: -4,
        left: 17,
      },
      iconStatusPositionBottomLeft: {
        top: 17,
        left: -4,
      },
      iconStatusPositionBottomRight: {
        top: 17,
        left: 17,
      },
    })

    let iconName: IconName | null = null
    let iconColor: IconColor | null = null

    switch (status) {
      case StatusState.SUCCESS:
        iconName = IconName.CHECK_CIRCLE
        iconColor = IconColor.SUCCESS
        break
      case StatusState.WARNING:
        iconName = IconName.EXCLAMATION_CIRCLE
        iconColor = IconColor.WARNING
        break
      case StatusState.ERROR:
        iconName = IconName.TIMES_CIRCLE
        iconColor = IconColor.ERROR
        break
      case StatusState.INFO:
        iconName = IconName.INFOS_CIRCLE
        iconColor = IconColor.INFO
        break
      default:
        break
    }

    if (status) {
      return (
        <View {...others} ref={ref}>
          {iconName && iconColor && (
            <View>
              <View
                style={[
                  styles.iconStatus,
                  (position === BadgePositionEnum.TOP_LEFT && styles.iconStatusPositionTopLeft) ||
                    (position === BadgePositionEnum.TOP_RIGHT && styles.iconStatusPositionTopRight) ||
                    (position === BadgePositionEnum.BOTTOM_LEFT && styles.iconStatusPositionBottomLeft) ||
                    (position === BadgePositionEnum.BOTTOM_RIGHT && styles.iconStatusPositionBottomRight) ||
                    styles.iconStatusPositionTopLeft,
                ]}
              >
                <Icon name={iconName} size={IconSize.SMALLER} color={iconColor} />
              </View>
              <View>{children}</View>
            </View>
          )}
        </View>
      )
    }

    return onClick ? (
      <View {...others} ref={ref}>
        <TouchableOpacity onPress={onClick} activeOpacity={0.85} testID={testId}>
          <View style={styles.badge} {...others}>
            <Text style={styles.text}>{label}</Text>
          </View>
        </TouchableOpacity>
      </View>
    ) : (
      <View style={styles.badge} {...others} ref={ref}>
        <Text style={styles.text}>{label}</Text>
        {!label && children && children}
      </View>
    )
  },
)

Badge.displayName = ComponentName.Badge

export default Badge
