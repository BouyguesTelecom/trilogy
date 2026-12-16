import { ComponentName } from '@/components/enumsComponentsName'
import { Icon, IconSize } from '@/components/icon'
import { Sticker } from '@/components/sticker'
import { useTrilogyContext } from '@/context/TrilogyContext'
import { hashClass } from '@/helpers/hashClassesHelpers'
import { VariantState } from '@/objects/facets/Variant'
import { is } from '@/services/classify'
import clsx from 'clsx'
import { forwardRef, useId, useRef, useEffect, useState } from 'react'
import { CheckboxTileProps, CheckboxTileRef } from '@/components/checkbox/tiles/tile/CheckboxTileProps'

/**
 * CheckboxTile Component
 * Selectable tile with a checkbox, label, optional icon, description and sticker.
 * @param label {string | ReactNode} Title of the tile. Native wraps a plain string in a Text.
 * @param description {string | ReactNode} Description shown under the label. Native vertical layout renders only string descriptions.
 * @param icon {IconName | IconNameValues} Icon shown in the tile.
 * @param sticker {string} Text of the sticker shown on the tile.
 * @param stickerVariant {VariantState | VariantStateValues} Variant of the sticker (MAIN|ACCENT|INFO). Default: ACCENT.
 * @param horizontal {boolean} Horizontal layout of the tile.
 * @param checked {boolean} Checked state. Web: synced with the prop unless `readonly` is set. Native: read only on the first render.
 * @param disabled {boolean} Disables the tile.
 * @param readonly {boolean} Prevents the user from changing the checked state.
 * @param name {string} Name of the checkbox. Web: set on the input. Native: sent as `checkboxName` to onChange (default empty string).
 * @param id {string} Id of the checkbox. Default: auto-generated. Web: set on the input and the label. Native: sent as `checkboxId` to onChange and used as `testID` of the checkbox box.
 * @param testId {string} Test id: `data-testid` on the input on Web, `testID` on the tile on Native.
 * @param children {ReactNode} Has no effect: the tile content comes from label, description and icon.
 * @param onChange {(event: { checkboxValue: string; checkboxName: string; checkboxChecked: boolean; checkboxId: string }) => void} Called when the checked state changes; `checkboxValue` is always an empty string.
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param value {string} Value of the checkbox input.
 * @param required {boolean} Marks the input as required.
 * @param className {string} Additional CSS classes.
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * @param accessibilityLabel {string} Accessibility label read by screen readers; applied only when `horizontal` is not set.
 */
const CheckboxTile = forwardRef<CheckboxTileRef, CheckboxTileProps>(
  (
    {
      checked,
      className,
      disabled,
      readonly,
      id = useId(),
      label,
      onChange,
      name,
      value,
      description,
      icon,
      horizontal,
      required,
      sticker,
      stickerVariant = VariantState.ACCENT,
      testId,
      ...others
    },
    ref,
  ): JSX.Element => {
    const { styled } = useTrilogyContext()
    const [_checked, setChecked] = useState<boolean>(checked || false)
    const refInput = useRef<HTMLInputElement>(null)

    useEffect(() => {
      if (!readonly) {
        setChecked(checked || false)
      }
    }, [checked, readonly])

    return (
      <div
        ref={ref}
        className={hashClass(styled, clsx('checkbox-tile', horizontal && is('horizontal'), className))}
        role='button'
        onClick={(e) => {
          if (disabled || readonly) return
          const target = e.target as HTMLElement
          if (target.closest('input, label')) return
          refInput.current?.click()
        }}
      >
        <input
          data-testid={testId}
          ref={refInput}
          type='checkbox'
          readOnly={readonly}
          required={required}
          id={id}
          disabled={disabled}
          name={name}
          value={value}
          checked={readonly ? checked : _checked}
          onChange={(e) => (onChange ? onChange : setChecked(e.target.checked))}
          {...others}
        />
        <div className={hashClass(styled, clsx('checkbox-container'))}>
          {icon && <Icon name={icon} size={IconSize.MEDIUM} />}
          {horizontal ? (
            <span>
              <label htmlFor={id} className={hashClass(styled, clsx('checkbox-title'))}>
                {label}
              </label>
              {description && <span className={hashClass(styled, clsx('checkbox-description'))}>{description}</span>}
            </span>
          ) : (
            <>
              <label htmlFor={id} className={hashClass(styled, clsx('checkbox-title'))}>
                {label}
              </label>
              {description && <span className={hashClass(styled, clsx('checkbox-description'))}>{description}</span>}
            </>
          )}
        </div>
        {sticker && <Sticker label={sticker} variant={stickerVariant} className='checkbox-sticker' small />}
      </div>
    )
  },
)

CheckboxTile.displayName = ComponentName.CheckboxTiles
export default CheckboxTile
