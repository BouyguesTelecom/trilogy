import { forwardRef } from 'react'
import { TouchableOpacity } from 'react-native'
import { memoStyles } from '@/helpers/memoStyles'
import { FabNativeRef, FabProps } from '@/components/fab/FabProps'
import { Alignable } from '@/objects/facets/Alignable'
import { getColorStyle, TrilogyColor } from '@/objects/facets/Color'
import { TypographyBold } from '@/objects/Typography/TypographyBold'
import { TypographyColor } from '@/objects/Typography/TypographyColor'
import { Icon, IconColor, IconName, IconSize } from '@/components/icon'
import { ComponentName } from '@/components/enumsComponentsName'
import { Text } from '@/components/text'
import { Theme } from '@/constants/theme'

/**
 * Fab Component
 * Floating Action Button made of an icon and an optional label.
 * @param children {string | ReactNode} Label of the fab; Native: only rendered when `extended` is `true`
 * @param iconName {IconName | IconNameValues} Icon displayed inside the button
 * @param extended {boolean} Extended mode: shows the label next to the icon
 * @param disabled {boolean} Disables the button
 * @param top {DimensionValue | number} Top offset; a falsy value (including 0) is ignored. Setting any offset positions the button absolutely (fixed on Web when `fixed` is `true`)
 * @param bottom {DimensionValue | number} Bottom offset; same rules as `top`
 * @param left {DimensionValue | number} Left offset; same rules as `top`
 * @param right {DimensionValue | number} Right offset; same rules as `top`
 * @param accessibilityLabel {string} Accessibility label (`aria-label` on Web)
 * @param onClick {(e?: OnClickEvent) => void} Called when the button is pressed; `e` is the click event on Web (propagation is stopped afterwards) and the press event on Native
 * @param testId {string} Test id (`data-testid` on Web, `testID` on Native)
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param fixed {boolean} Uses `position: fixed` instead of `absolute` when an offset is set. Default: `true`
 * @param id {string} Custom id attribute
 * @param className {string} Additional CSS classes
 */
const Fab = forwardRef<FabNativeRef, FabProps>(
  (
    { children, accessibilityLabel, iconName, extended, onClick, top, bottom, left, right, disabled, testId },
    ref,
  ): JSX.Element => {
    const styles = memoStyles({
      button: {
        backgroundColor: getColorStyle(TrilogyColor.MAIN),
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: Theme.radius.sm,
        minHeight: 56,
        height: 'auto',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.2,
        shadowRadius: 6,
        elevation: 3,
        position: top || bottom || left || right ? 'absolute' : 'relative',
        top: top ? top : 'auto',
        right: right ? right : 'auto',
        left: left ? left : 'auto',
        bottom: bottom ? bottom : 'auto',
        width: extended ? 'auto' : 60,
        flexDirection: 'row',
        zIndex: 999,
      },
      label: {
        marginTop: 'auto',
        marginBottom: 'auto',
        marginLeft: 10,
        marginRight: 16,
      },
      icon: {
        marginLeft: extended ? 16 : 0,
        marginRight: extended ? 8 : 0,
      },
      extended: {
        height: 56,
      },
    })

    return (
      <TouchableOpacity
        ref={ref}
        style={[styles.button, extended && styles.extended]}
        accessibilityLabel={accessibilityLabel}
        onPress={(e?: unknown) => onClick?.(e)}
        disabled={disabled}
        testID={testId}
      >
        {extended ? (
          <>
            <Icon
              name={iconName as IconName}
              color={IconColor.WHITE}
              size={IconSize.MEDIUM}
              align={Alignable.ALIGNED_CENTER}
            />
            <Text style={styles.label} typo={[TypographyColor.TEXT_WHITE, TypographyBold.TEXT_WEIGHT_SEMIBOLD]}>
              {children}
            </Text>
          </>
        ) : (
          <Icon
            name={iconName as IconName}
            color={IconColor.WHITE}
            size={IconSize.MEDIUM}
            align={Alignable.ALIGNED_CENTER}
          />
        )}
      </TouchableOpacity>
    )
  },
)

Fab.displayName = ComponentName.Fab

export default Fab
