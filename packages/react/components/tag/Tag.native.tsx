import { ComponentName } from '@/components/enumsComponentsName'
import { Icon, IconColor, IconSize } from '@/components/icon'
import { getColorStyle, TrilogyColor } from '@/objects/facets/Color'
import { getStatusStyle } from '@/objects/facets/Status'
import { forwardRef } from 'react'
import { Theme } from '@/constants/theme'
import { Text, View } from 'react-native'
import { memoStyles } from '@/helpers/memoStyles'
import { TagNativeRef, TagProps } from '@/components/tag/TagProps'

/**
 * Tag Component
 * Small pill that labels or categorizes an item, with an optional icon.
 * @param label {string} Text of the tag.
 * @param variant {TagVariant | TagVariantValues} Color variant (SUCCESS|INFO|ERROR|WARNING). Native: without variant, a neutral background is used.
 * @param inverted {boolean} Inverted colors. Native: light background with the variant color on the text.
 * @param small {boolean} Smaller tag.
 * @param iconName {IconName} Icon displayed before the label.
 * @param testId {string} Test id. Web: `data-testid` on the root. Native: `<testId>-icon` on the icon only, the root has none.
 * @param id {string} Id of the root element.
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes on the root element.
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * @param accessibilityLabel {string} Accessibility label of the root view.
 **/
const Tag = forwardRef<TagNativeRef, TagProps>(
  ({ label, variant, inverted, iconName, small, testId, ...others }, ref): JSX.Element => {
    const textColor = inverted ? getColorStyle(variant as TrilogyColor) : getColorStyle(TrilogyColor.MAIN)

    const backgroundColor = variant && getStatusStyle(variant).backgroundColor

    const styles = memoStyles({
      tag: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        alignSelf: 'center',
        borderRadius: Theme.radius.full,
        paddingHorizontal: 8,
        paddingVertical: 4,
        minHeight: small ? 24 : 32,
        backgroundColor:
          (inverted && getColorStyle(TrilogyColor.BACKGROUND)) ||
          (variant && (backgroundColor as TrilogyColor)) ||
          getColorStyle(TrilogyColor.NEUTRAL_FADE),
      },
      text: {
        alignSelf: 'center',
        alignItems: 'center',
        fontWeight: '500',
        justifyContent: 'center',
        color: textColor,
        fontSize: small ? 12 : 16,
      },
      icon: {
        marginRight: small ? 3 : 6,
      },
      button: {
        flexDirection: 'row',
      },
    })

    return (
      <View ref={ref} style={styles.tag} {...others}>
        {iconName && (
          <View style={styles.icon}>
            <Icon
              color={IconColor[variant || IconColor.BACKGROUND]}
              size={small ? IconSize.SMALLER : IconSize.SMALL}
              name={iconName}
              testId={`${testId}-icon`}
            />
          </View>
        )}
        <Text style={styles.text}>{label}</Text>
      </View>
    )
  },
)

Tag.displayName = ComponentName.Tag

export default Tag
