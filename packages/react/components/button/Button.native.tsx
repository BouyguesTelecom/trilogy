import { ComponentName } from '@/components/enumsComponentsName'
import { Icon, IconSize } from '@/components/icon'
import { View } from '@/components/view'
import { getTypographyBoldStyle, TypographyBold } from '@/objects/Typography/TypographyBold'
import { getButtonColorStyle, getColorStyle, TrilogyColor } from '@/objects/facets/Color'
import { getLoadingClassName } from '@/objects/facets/Loadable'
import { getVariantClassName } from '@/objects/facets/Variant'
import { forwardRef } from 'react'
import { ActivityIndicator, Text, TouchableOpacity } from 'react-native'
import { memoStyles } from '@/helpers/memoStyles'
import { ButtonVariant } from '@/components/button/ButtonEnum'
import { ButtonNativeRef, ButtonProps } from '@/components/button/ButtonProps'
import { Theme } from '@/constants/theme'

/**
 * Button Component
 * Clickable action element, rendered as a button, an input, or a link.
 * @param children {ReactNode} Button content (Web: also the `value` of the `input` markup; Native: only strings are rendered, unless `iconName` is set)
 * @param variant {ButtonVariant | ButtonVariantValues} Visual variant (CONVERSION|PRIMARY|SECONDARY|GHOST)
 * @param fullwidth {boolean} Makes the button take the full width of its container
 * @param loading {boolean} Loading state (Web: `is-loading` class; Native: shows a spinner in place of the content and disables the button)
 * @param disabled {boolean} Disables the button (Web: also `aria-disabled` on a link, and `routerLink` is not used)
 * @param iconName {IconName | IconNameValues} Icon displayed before the content (Web: not rendered with the `input` markup; Native: hidden while `loading`)
 * @param onClick {(e?: OnClickEvent) => void} Called when the button is clicked or pressed, never when `disabled`. Web: also stops event propagation and is not called with `routerLink`
 * @param accessibilityLabel {string} Accessibility label (Web: `aria-label`). Default (Native): `children` when it is a string, otherwise `NotSpecified`
 * @param testId {string} Test id (Web: `data-testid`; Native: `testID`, default: `children` when it is a string, otherwise `NotSpecified`)
 * @param id {string} Custom id attribute (Web: not applied with `routerLink`; Native: set on the TouchableOpacity)
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param markup {ButtonMarkup | ButtonMarkupValues} HTML element (button|input|a). Default: button
 * @param type {ButtonType | ButtonTypeValues} Button type (button|reset|submit). Default: button, or submit with the `input` markup
 * @param name {string} Name attribute of the button or input
 * @param href {string} Url of the link. Renders an `<a>` element
 * @param to {string} Router link destination, used with `routerLink`. Renders a link instead of a button
 * @param routerLink {ElementType} Custom router link component, used with `to`
 * @param className {string} Additional CSS classes
 */
const Button = forwardRef<ButtonNativeRef, ButtonProps>(
  (
    { children, variant, onClick, disabled, loading, fullwidth, testId, accessibilityLabel, iconName, ...others },
    ref,
  ): JSX.Element => {
    const loaderColor = getColorStyle(TrilogyColor.BACKGROUND)
    const isLoading = typeof loading === 'string' && getLoadingClassName(loading) === 'loading'

    const background = disabled
      ? TrilogyColor.NEUTRAL_FADE
      : isLoading
      ? getButtonColorStyle(TrilogyColor.BACKGROUND)
      : typeof loading === 'boolean' && loading
      ? TrilogyColor.NEUTRAL
      : variant === ButtonVariant.SECONDARY
      ? TrilogyColor.MAIN_FADE
      : variant === ButtonVariant.CONVERSION
      ? TrilogyColor.ACCENT
      : variant === ButtonVariant.GHOST
      ? 'transparent'
      : TrilogyColor.MAIN

    const color =
      variant && ['secondary', 'ghost'].includes(getVariantClassName(variant))
        ? TrilogyColor.FONT
        : TrilogyColor.BACKGROUND

    const borderColor =
      disabled && variant === ButtonVariant.PRIMARY
        ? TrilogyColor.DISABLED
        : !disabled && !!loading && variant === ButtonVariant.PRIMARY
        ? TrilogyColor.DISABLED
        : !disabled && variant === ButtonVariant.PRIMARY
        ? TrilogyColor.INFO_FADE
        : TrilogyColor.BACKGROUND

    const styles = memoStyles({
      button: {
        maxWidth: '100%',
        minWidth: '100%',
        paddingTop: variant === ButtonVariant.PRIMARY ? 13 : 15,
        paddingBottom: variant === ButtonVariant.PRIMARY ? 13 : 15,
        paddingLeft: variant === ButtonVariant.PRIMARY ? 13 : 15,
        paddingRight: variant === ButtonVariant.PRIMARY ? 13 : 15,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: getColorStyle(background),
        borderRadius: Theme.radius.sm,
        minHeight: 45,
        height: loading ? 52 : 'auto',
        borderColor: getColorStyle(borderColor),
      },
      text: {
        fontFamily: getTypographyBoldStyle(TypographyBold.TEXT_WEIGHT_SEMIBOLD),
        color: getColorStyle(color),
        alignSelf: 'center',
        alignItems: 'center',
        fontWeight: 'bold',
        justifyContent: 'center',
      },
      textDisabled: {
        color: getColorStyle(TrilogyColor.DISABLED),
        alignSelf: 'center',
        alignItems: 'center',
        fontWeight: 'bold',
        justifyContent: 'center',
      },
      textDisabledIcon: {
        color: getColorStyle(TrilogyColor.DISABLED),
        alignSelf: 'center',
        alignItems: 'center',
        fontWeight: 'bold',
        justifyContent: 'center',
        marginLeft: 12,
      },
      fullwidth: {
        alignSelf: 'stretch',
      },
      buttonIconContainer: {
        flexDirection: 'row',
        alignSelf: 'center',
        alignItems: 'center',
        fontWeight: 'bold',
        justifyContent: 'center',
      },
      buttonIconText: {
        color: getColorStyle(color),
        alignSelf: 'center',
        alignItems: 'center',
        fontWeight: 'bold',
        justifyContent: 'center',
        marginLeft: 8,
      },
    })

    const buttonTestId = testId ? testId : typeof children === 'string' ? children : 'NotSpecified'
    const buttonAccessibilityLabel = accessibilityLabel
      ? accessibilityLabel
      : typeof children === 'string'
      ? children
      : 'NotSpecified'

    return (
      <TouchableOpacity
        ref={ref}
        accessible={!!buttonAccessibilityLabel}
        accessibilityLabel={buttonAccessibilityLabel}
        testID={buttonTestId}
        disabled={disabled || loading}
        style={[styles.button, fullwidth && styles.fullwidth]}
        onPress={(e?: unknown) => onClick?.(e)}
        {...others}
      >
        {loading && typeof loading === 'string' && getLoadingClassName(loading) === 'loading' && (
          <View
            style={{
              alignItems: 'center',
              justifyContent: 'center',
              height: 45,
            }}
          >
            <ActivityIndicator color={loaderColor} testID='activity-indicator' />
          </View>
        )}
        {loading && typeof loading === 'boolean' && loading === true && (
          <View
            style={{
              alignItems: 'center',
              height: 45,
              justifyContent: 'center',
            }}
          >
            <ActivityIndicator color={loaderColor} testID='activity-indicator' />
          </View>
        )}
        {loading && typeof loading === 'string' && getLoadingClassName(loading) === 'loaded' && (
          <Text style={(!disabled && styles.text) || (disabled && styles.textDisabled)}>{children}</Text>
        )}
        {!loading && children && typeof children === 'string' && !iconName && (
          <Text style={(!disabled && styles.text) || (disabled && styles.textDisabled)}>{children}</Text>
        )}
        {!loading && iconName && (
          <View style={styles.buttonIconContainer}>
            <Icon
              name={iconName}
              size={IconSize.SMALL}
              color={
                disabled
                  ? TrilogyColor.DISABLED
                  : variant === 'SECONDARY' || variant === 'GHOST'
                  ? TrilogyColor.MAIN
                  : TrilogyColor.BACKGROUND
              }
              testId='button-icon'
            />
            <Text style={(!disabled && styles.buttonIconText) || (disabled && styles.textDisabledIcon)}>
              {children}
            </Text>
          </View>
        )}
      </TouchableOpacity>
    )
  },
)

Button.displayName = ComponentName.Button

export default Button
