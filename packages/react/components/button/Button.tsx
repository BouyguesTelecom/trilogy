import { Icon } from '@/components/icon'
import { useTrilogyContext } from '@/context/TrilogyContext'
import { hashClass } from '@/helpers/hashClassesHelpers'
import { getButtonVariantClassName } from '@/objects/facets/Color'
import { Loading, LoadingValues } from '@/objects/facets/Loadable'
import { is } from '@/services/classify'
import clsx from 'clsx'
import { ElementType, Ref, forwardRef } from 'react'
import { ComponentName } from '@/components/enumsComponentsName'
import { ButtonMarkup, ButtonMarkupValues, ButtonVariant, ButtonVariantValues } from '@/components/button/ButtonEnum'
import { ButtonProps, ButtonRef } from '@/components/button/ButtonProps'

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
const Button = forwardRef<ButtonRef, ButtonProps>(
  (
    {
      markup,
      loading,
      variant,
      href,
      id,
      fullwidth,
      children,
      className,
      to,
      accessibilityLabel,
      onClick,
      name,
      routerLink,
      type,
      iconName,
      disabled,
      testId,
      ...others
    },
    ref,
  ): JSX.Element => {
    const isDisabled = disabled || false
    const { styled } = useTrilogyContext()

    /** Check if specified markup is valid */
    const isCorrectMarkup = (stringMarkup: ButtonMarkup | ButtonMarkupValues) => {
      if (stringMarkup in ButtonMarkup || Object.values(ButtonMarkup).includes(stringMarkup as ButtonMarkup))
        return true
    }

    const getClassNames = (
      loading?: Loading | LoadingValues | boolean,
      variant?: ButtonVariant | ButtonVariantValues,
      fullwidth?: boolean,
      className?: string,
    ) => {
      return clsx(
        'button',
        loading && is('loading'),
        variant && is(getButtonVariantClassName(variant)),
        fullwidth && is('fullwidth'),
        className,
      )
    }

    const classes = hashClass(styled, getClassNames(loading, variant, fullwidth, className))
    const Tag = markup && isCorrectMarkup(markup) ? markup : 'button'

    if (Tag === 'button' && !href && !to) {
      return (
        <button
          data-testid={testId}
          ref={ref as Ref<HTMLButtonElement>}
          id={id}
          aria-label={accessibilityLabel}
          className={classes}
          disabled={isDisabled}
          name={name}
          onClick={(e) => {

            !isDisabled && onClick?.(e)
            e.stopPropagation()
          }}
          type={type ?? 'button'}
          {...others}
        >
          {iconName && <Icon name={iconName} />}
          {children}
        </button>
      )
    }

    if (Tag === 'input') {
      return (
        <input
          data-testid={testId}
          ref={ref as Ref<HTMLInputElement>}
          id={id}
          className={classes}
          aria-label={accessibilityLabel}
          name={name}
          onClick={(e) => {

            !isDisabled && onClick?.(e)
            e.stopPropagation()
          }}
          disabled={isDisabled}
          type={type ?? 'submit'}
          value={`${children}`}
          {...others}
        />
      )
    }

    if (routerLink && to && !isDisabled) {
      const RouterLink = (routerLink ? routerLink : 'a') as ElementType
      return (
        <RouterLink
          ref={ref}
          aria-label={accessibilityLabel}
          to={to}
          className={classes}
          data-testid={testId}
          {...others}
        >
          {iconName && <Icon name={iconName} />}
          {children}
        </RouterLink>
      )
    }

    return (
      <a
        data-testid={testId}
        ref={ref as Ref<HTMLAnchorElement>}
        id={id}
        aria-label={accessibilityLabel}
        className={classes}
        href={href}
        onClick={(e) => {

          !isDisabled && onClick?.(e)
          e.stopPropagation()
        }}
        {...others}
        {...(disabled && { 'aria-disabled': true })}
      >
        {iconName && <Icon name={iconName} />}
        {children}
      </a>
    )
  },
)

Button.displayName = ComponentName.Button
export default Button
