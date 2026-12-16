import { ComponentName } from '@/components/enumsComponentsName'
import { RadiusValues } from '@/components/image'
import { PromptContext } from '@/components/prompt/context'
import { getColorStyle, TrilogyColor } from '@/objects/facets/Color'
import { getRadiusStyle } from '@/objects/facets/Radius'
import { useContext, forwardRef } from 'react'
import { Pressable } from 'react-native'
import { memoStyles } from '@/helpers/memoStyles'
import { PromptButtonNativeRef, PromptButtonProps } from '@/components/prompt/toolbar/tools/button/PromptButtonProps'

/**
 * PromptButton Component
 * Button of a prompt toolbar, used for custom tools and actions.
 * @param children {ReactNode} Button content
 * @param rounded {boolean} Makes the button round (Web: `is-rounded` class; Native: 36 radius)
 * @param disabled {boolean} Disables the button, also disabled when the prompt is disabled
 * @param readOnly {boolean} Prevents `onClick` from being called, also read-only when the prompt is read-only
 * @param onClick {(e?: OnClickEvent) => void} Called when the button is clicked, not when it is disabled or read-only. Web: receives the click event; Native: called without event (`e` is `undefined`).
 * @param accessibilityLabel {string} Accessibility label (Web: `aria-label`)
 * @param id {string} Custom id attribute
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param iconName {IconName | IconNameValues} Icon displayed before the content
 * @param variant {ButtonVariant} Visual variant (CONVERSION|PRIMARY|SECONDARY|GHOST). Default: GHOST.
 * @param testId {string} Test id set as `data-testid`
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * @param active {boolean} Highlights the button with the main color
 */
const PromptButton = forwardRef<PromptButtonNativeRef, PromptButtonProps>(
  ({ disabled, active, onClick, rounded, readOnly, ...others }, ref) => {
    const { isDisabled, isReadonly } = useContext(PromptContext)
    const isDisable = isDisabled || disabled
    const isReadOnly = isReadonly || readOnly

    const styles = memoStyles({
      button: {
        height: 36,
        minWidth: 36,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: rounded ? 36 : getRadiusStyle(RadiusValues.SMALL),
        backgroundColor: getColorStyle(
          isDisable && (others as any)?.isSubmit
            ? TrilogyColor?.DISABLED
            : !(others as any)?.isActive && (others as any)?.isSubmit
            ? 'DISABLED_FADE'
            : active
            ? TrilogyColor.MAIN
            : 'transparent',
        ),
      },
    })

    const handleClick = () => {
      if (onClick && !isReadOnly && !isDisable) {
        onClick()
      }
    }

    return <Pressable onPress={handleClick} ref={ref} style={styles.button} disabled={isDisable} {...others} />
  },
)

PromptButton.displayName = ComponentName.PromptButton
export default PromptButton
