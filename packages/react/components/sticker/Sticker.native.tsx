import { ComponentName } from '@/components/enumsComponentsName'
import { Icon, IconSize } from '@/components/icon'
import { Text } from '@/components/text'
import { isIOS } from '@/helpers/device.native'
import { getColorStyle, TrilogyColor } from '@/objects/facets/Color'
import { getVariantStyle } from '@/objects/facets/Variant'
import { TypographyBold } from '@/objects/Typography/TypographyBold'
import { forwardRef } from 'react'
import { View } from 'react-native'
import { memoStyles } from '@/helpers/memoStyles'
import { StickerNativeRef, StickerProps } from '@/components/sticker/StickerProps'
import { Theme } from '@/constants/theme'

/**
 * Sticker Component
 * Small rounded label used to highlight a piece of information, with an optional icon.
 * @param label {string} Text displayed in the sticker
 * @param iconName {IconName | IconNameValues} Icon displayed before the label
 * @param variant {VariantState | VariantStateValues} Color variant (MAIN|ACCENT|INFO). Native default: MAIN
 * @param small {boolean} Displays a smaller sticker
 * @param outlined {boolean} Displays the sticker with an outline instead of a filled background
 * @param accessibilityLabel {string} Accessibility label of the sticker (`aria-label` on Web)
 * @param id {string} Id set on the root element
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes applied on the root element
 * @param testId {string} Test id set as `data-testid` on the root element
 */
const Sticker = forwardRef<StickerNativeRef, StickerProps>(
  ({ variant, small, outlined, label, iconName, accessibilityLabel, ...others }, ref): JSX.Element => {
    const defaultColor = getColorStyle(TrilogyColor.MAIN)
    const styles = memoStyles({
      sticker: {
        flexDirection: 'row',
        justifyContent: 'center',
        paddingTop: small ? 3 : 7,
        paddingBottom: small ? 3 : 7,
        paddingLeft: small ? 8 : 16,
        paddingRight: small ? 8 : 16,
        alignSelf: 'flex-start',
        borderWidth: outlined ? 2 : 0,
        borderColor: (outlined && defaultColor) || 'transparent',
        backgroundColor: (outlined && 'white') || (variant && getVariantStyle(variant)) || defaultColor,
        borderRadius: Theme.radius.full,
        marginTop: 0,
        fontSize: small ? 12 : 16,
        top: 0,
        alignItems: 'center',
        textAlign: 'center',
      },
      text: {
        lineHeight: (!small && 20) || 15,
        textAlign: 'center',
        color: (outlined && defaultColor) || getColorStyle(TrilogyColor.BACKGROUND),
        justifyContent: 'center',
        alignSelf: 'center',
        fontSize: (!small && 16) || 12,
        transform: isIOS ? [{ skewX: '0deg' }] : [],
        marginLeft: (iconName && small && 4) || (iconName && !small && 5) || 0,
        marginTop: 1,
      },
    })

    return (
      <View ref={ref} style={styles.sticker} accessibilityLabel={accessibilityLabel} {...others}>
        {iconName && (
          <Icon color={TrilogyColor.BACKGROUND} size={small ? IconSize.SMALLER : IconSize.SMALL} name={iconName} />
        )}
        {label && (
          <Text style={styles.text} typo={[TypographyBold.TEXT_WEIGHT_SEMIBOLD]}>
            {label}
          </Text>
        )}
      </View>
    )
  },
)

Sticker.displayName = ComponentName.Sticker

export default Sticker
