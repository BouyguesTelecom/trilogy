import { ComponentName } from '@/components/enumsComponentsName'
import { createContext, Ref, forwardRef } from 'react'
import { ScrollView, View } from 'react-native'
import { memoStyles } from '@/helpers/memoStyles'
import { ChipsListNativeRef, ChipsListProps } from '@/components/chips/list/ChipsListProps'

export const ChipsContext = createContext({ isMultiple: false })

/**
 * ChipsList Component
 * Container that groups Chips.
 * @param children {ReactNode | ReactElement} Chips of the list
 * @param multiple {boolean} Multiple selection mode: Native shows a check icon on active chips, Web adds the `is-multiple` class
 * @param scrollable {boolean} Makes the list scrollable horizontally. Default: `true` on Native, not scrollable on Web
 * @param accessibilityLabelledBy {string} Id of the element that labels the list (`aria-labelledby` on Web, `accessibilityLabelledBy` on Android)
 * @param testId {string} Test id (`data-testid` on Web, `testID` on Native)
 * @param id {string} Custom id attribute. Native: applied as `nativeID` only when `scrollable` is `false`
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes
 */
const ChipsList = forwardRef<ChipsListNativeRef, ChipsListProps>(
  ({ children, multiple, scrollable = true, testId, ...others }, ref): JSX.Element => {
    const styles = memoStyles({
      container: {
        flexWrap: 'wrap',
        flexDirection: 'row',
      },
    })

    return (
      <ChipsContext.Provider value={{ isMultiple: multiple || false }}>
        {scrollable ? (
          <ScrollView
            testID={testId}
            ref={ref as Ref<ScrollView>}
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.container}
            {...others}
          >
            {children}
          </ScrollView>
        ) : (
          <View ref={ref as Ref<View>} style={styles.container} {...others}>
            {children}
          </View>
        )}
      </ChipsContext.Provider>
    )
  },
)

ChipsList.displayName = ComponentName.ChipsList

export default ChipsList
