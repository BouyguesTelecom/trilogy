import { ComponentName } from '@/components/enumsComponentsName'
import { Icon, IconName, IconSize } from '@/components/icon'
import { SpacerSize } from '@/components/spacer'
import { Sticker } from '@/components/sticker'
import { Text, TextLevels } from '@/components/text'
import { View } from '@/components/view'
import { getColorStyle, TrilogyColor } from '@/objects/facets/Color'
import { TypographyAlign } from '@/objects/Typography/TypographyAlign'
import { TypographyBold } from '@/objects/Typography/TypographyBold'
import { VariantState } from '@/objects/facets/Variant'
import { useContext, useState, forwardRef, useId } from 'react'
import { TouchableOpacity, View as ViewRN } from 'react-native'
import { memoStyles } from '@/helpers/memoStyles'
import { CheckboxTilesContext } from '@/components/checkbox/tiles/context'
import { CheckboxTileNativeRef, CheckboxTileProps } from '@/components/checkbox/tiles/tile/CheckboxTileProps'
import { Theme } from '@/constants/theme'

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
const CheckboxTile = forwardRef<CheckboxTileNativeRef, CheckboxTileProps>(
  (
    {
      disabled,
      checked,
      readonly,
      id = useId(),
      label,
      onChange,
      name,
      description,
      icon,
      horizontal,
      sticker,
      stickerVariant = VariantState.ACCENT,
      testId,
      ...others
    },
    ref,
  ): JSX.Element => {
    const [_checked, setChecked] = useState<boolean>(checked || false)
    const [stickerHeight, setStickerHeight] = useState<number>(0)
    const { isGrid } = useContext(CheckboxTilesContext)

    const styles = memoStyles({
      container: {
        flexDirection: 'row',
        paddingBottom: 5,
        justifyContent: 'flex-start',
      },
      checkBox: {
        alignItems: 'center',
        justifyContent: 'center',
        borderColor: getColorStyle(
          disabled ? TrilogyColor.DISABLED_FADE : _checked ? TrilogyColor.MAIN : TrilogyColor.STROKE,
        ),
        borderWidth: 1,
        width: 19,
        height: 19,
        borderRadius: Theme.radius.xs,
        backgroundColor: getColorStyle(
          disabled ? TrilogyColor.DISABLED_FADE : _checked ? TrilogyColor.MAIN : 'transparent',
        ),
      },
      label: {
        color: getColorStyle(disabled ? TrilogyColor.DISABLED : TrilogyColor.MAIN),
      },
      tile: {
        flex: isGrid ? 1 : undefined,
        padding: _checked ? SpacerSize.FOUR - 1 : SpacerSize.FOUR,
        maxWidth: isGrid ? '100%' : '50%',
        borderWidth: (_checked && 2) || 1,
        width: 'auto',
        borderColor: getColorStyle(
          disabled ? TrilogyColor.DISABLED_FADE : _checked ? TrilogyColor.MAIN : TrilogyColor.STROKE,
        ),
        borderRadius: Theme.radius.md,
        textAlign: 'center',
        alignItems: 'center',
        backgroundColor: getColorStyle(disabled ? TrilogyColor.DISABLED_FADE : 'transparent'),
      },
      tileDescription: {
        color: getColorStyle(disabled ? TrilogyColor.DISABLED_FADE : TrilogyColor.MAIN),
        alignSelf: horizontal ? 'flex-start' : 'center',
      },
      horizontal: {
        flex: isGrid ? 1 : undefined,
        flexDirection: 'row',
        alignItems: 'center',
        gap: SpacerSize.THREE,
        padding: _checked ? SpacerSize.FOUR - 1 : SpacerSize.FOUR,
        width: '100%',
        height: 'auto',
        borderWidth: (_checked && 2) || 1,
        borderColor: getColorStyle(
          disabled ? TrilogyColor.DISABLED_FADE : _checked ? TrilogyColor.MAIN : TrilogyColor.STROKE,
        ),
        borderRadius: Theme.radius.md,
        backgroundColor: getColorStyle(disabled ? TrilogyColor.DISABLED_FADE : 'transparent'),
      },
      sticker: {
        position: 'absolute',
        top: _checked ? -stickerHeight / 2 - 1 : -stickerHeight / 2,
        right: _checked ? 15 : 16,
      },
    })

    const handleClick = () => {
      if (!readonly) {
        setChecked(!_checked)
        if (onChange) {
          onChange({
            checkboxId: id,
            checkboxValue: '',
            checkboxName: name || '',
            checkboxChecked: !_checked,
          })
        }
      }
    }

    if (horizontal) {
      return (
        <TouchableOpacity
          testID={testId}
          ref={ref}
          disabled={disabled}
          style={styles.horizontal}
          onPress={() => handleClick()}
        >
          {sticker && (
            <ViewRN style={styles.sticker} onLayout={(e) => setStickerHeight(e.nativeEvent.layout.height)}>
              <Sticker label={sticker} variant={stickerVariant} className='radio-sticker' small />
            </ViewRN>
          )}

          <TouchableOpacity style={styles.checkBox} disabled={disabled} testID={id} onPressIn={() => handleClick()}>
            {_checked && <Icon size={IconSize.SMALLER} color={TrilogyColor.BACKGROUND} name={IconName.CHECK} />}
          </TouchableOpacity>

          {icon && (
            <ViewRN
              style={{
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <Icon size={IconSize.SMALL} name={icon} color={disabled ? TrilogyColor.DISABLED : TrilogyColor.MAIN} />
            </ViewRN>
          )}

          <View style={{ gap: SpacerSize.ONE, flex: 1 }}>
            {label && typeof label.valueOf() === 'string' ? (
              <Text style={styles.label} level={TextLevels.ONE} typo={TypographyBold.TEXT_WEIGHT_SEMIBOLD}>
                {String(label)}
              </Text>
            ) : (
              label
            )}
            {description && typeof description.valueOf() === 'string' ? (
              <Text level={TextLevels.TWO} style={styles.tileDescription}>
                {String(description)}
              </Text>
            ) : (
              description
            )}
          </View>
        </TouchableOpacity>
      )
    }

    return (
      <TouchableOpacity
        testID={testId}
        ref={ref}
        disabled={disabled}
        style={styles.tile}
        onPress={handleClick}
        {...others}
      >
        {sticker && (
          <ViewRN style={styles.sticker} onLayout={(e) => setStickerHeight(e.nativeEvent.layout.height)}>
            <Sticker label={sticker} variant={stickerVariant} className='radio-sticker' small />
          </ViewRN>
        )}
        <View style={{ gap: SpacerSize.TWO }}>
          <TouchableOpacity style={[styles.checkBox]} disabled={disabled} testID={id} onPressIn={handleClick}>
            {_checked && <Icon size={IconSize.SMALLER} color={TrilogyColor.BACKGROUND} name={IconName.CHECK} />}
          </TouchableOpacity>
          {icon && (
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Icon size={IconSize.SMALL} color={disabled ? TrilogyColor.DISABLED : TrilogyColor.MAIN} name={icon} />
            </View>
          )}
          {label && typeof label.valueOf() === 'string' ? (
            <Text
              level={TextLevels.ONE}
              typo={[TypographyBold.TEXT_WEIGHT_SEMIBOLD, TypographyAlign.TEXT_CENTERED]}
              style={[styles.label]}
            >
              {String(label)}
            </Text>
          ) : (
            label
          )}
          {description && typeof description.valueOf() === 'string' && (
            <Text level={TextLevels.TWO} typo={[TypographyAlign.TEXT_CENTERED]}>
              {String(description)}
            </Text>
          )}
        </View>
      </TouchableOpacity>
    )
  },
)

CheckboxTile.displayName = ComponentName.CheckboxTiles

export default CheckboxTile
