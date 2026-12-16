import { ComponentName } from '@/components/enumsComponentsName'
import { Spacer, SpacerSize } from '@/components/spacer'
import { Text, TextLevels } from '@/components/text'
import { getColorStyle, TrilogyColor } from '@/objects/facets/Color'
import { useContext, useEffect, useState, forwardRef } from 'react'
import { Theme } from '@/constants/theme'
import { GestureResponderEvent, TouchableOpacity } from 'react-native'
import { memoStyles } from '@/helpers/memoStyles'
import { Icon, IconColor, IconName, IconSize } from '@/components/icon'
import { ChipsNativeRef, ChipsProps } from '@/components/chips/ChipsProps'
import { ChipsContext } from '@/components/chips/list/ChipsList.native'

/**
 * Chips Component
 * Selectable chip that has to be rendered inside a ChipsList component.
 * @param children {string | ReactNode} Chips content
 * @param active {boolean} Renders the chips as selected (`aria-pressed` on Web). Native: also shows a check icon when the parent ChipsList is `multiple`
 * @param disabled {boolean} Disables the chips
 * @param onClick {(e?: OnClickEvent) => void} Called when the chips is pressed; `e` is the click event on Web and the press event on Native
 * @param testId {string} Test id (`data-testid` on Web, `testID` on Native)
 * @param id {string} Custom id attribute (`nativeID` on Native)
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * @param accessibilityLabel {string} Accessibility label of the chips
 */
const Chips = forwardRef<ChipsNativeRef, ChipsProps>(
  ({ children, onClick, disabled, active, testId, ...others }, ref): JSX.Element => {
    const [activeItem, setActiveItem] = useState<boolean>(active || false)
    const chipsContext = useContext(ChipsContext)

    useEffect(() => {
      setActiveItem(active || false)
    }, [active])

    const styles = memoStyles({
      chips: {
        backgroundColor:
          (disabled && getColorStyle(TrilogyColor.NEUTRAL_FADE)) ||
          (activeItem && getColorStyle(TrilogyColor.MAIN)) ||
          getColorStyle(TrilogyColor.BACKGROUND),
        borderRadius: Theme.radius.full,
        paddingLeft: 12,
        paddingRight: 12,
        paddingTop: 6,
        paddingBottom: 5,
        margin: 6,
        borderColor: active ? getColorStyle(TrilogyColor.MAIN) : getColorStyle(TrilogyColor.STROKE),
        borderWidth: 1,
        flexDirection: 'row',
      },
      text: {
        alignSelf: 'center',
        color:
          (disabled && getColorStyle(TrilogyColor.DISABLED)) ||
          (active && getColorStyle(TrilogyColor.BACKGROUND)) ||
          getColorStyle(TrilogyColor.MAIN),
        paddingTop: 1,
      },
    })

    return (
      <TouchableOpacity
        testID={testId}
        ref={ref}
        disabled={disabled}
        style={styles.chips}
        onPress={(e?: GestureResponderEvent) => {
          setActiveItem(active || false)
          if (onClick) {
            onClick(e)
          }
        }}
        {...others}
      >
        {chipsContext.isMultiple && active && (
          <>
            <Icon size={IconSize.SMALLER} color={IconColor.WHITE} name={IconName.CHECK} />
            <Spacer horizontal size={SpacerSize.ONE} />
          </>
        )}
        <Text level={TextLevels.TWO} style={styles.text}>
          {children}
        </Text>
      </TouchableOpacity>
    )
  },
)

Chips.displayName = ComponentName.Chips
export default Chips
