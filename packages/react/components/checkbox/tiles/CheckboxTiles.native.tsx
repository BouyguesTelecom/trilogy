import { ComponentName } from '@/components/enumsComponentsName'
import { SpacerSize } from '@/components/spacer'
import { getAlignStyle } from '@/objects/facets/Alignable'
import { ReactNode, RefObject, useCallback, useMemo, Children, forwardRef, isValidElement } from 'react'
import { FlatList, View } from 'react-native'
import { memoStyles } from '@/helpers/memoStyles'
import { CheckboxTilesNativeRef, CheckboxTilesProps } from '@/components/checkbox/tiles/CheckboxTilesProps'
import { CheckboxTilesContext } from '@/components/checkbox/tiles/context'

/**
 * CheckboxTiles Component
 * Group of CheckboxTile elements laid out in a row or a grid.
 * @param children {ReactNode} CheckboxTile elements of the group.
 * @param numberCols {GridSize | GridItemSize} Number of columns of the grid (1-12), or per breakpoint. Web: any breakpoint (mobile|tablet|touch|desktop|widescreen|fullhd). Native: a number or the `mobile`/`tablet` value; 1 or unset keeps a wrapping row.
 * @param align {Align | AlignValues | Alignable | AlignableValues} Horizontal alignment of the tiles (START|CENTER|END). Native: used only without a grid (`numberCols` unset or 1).
 * @param verticalAlign {Align | AlignValues | Alignable | AlignableValues} Vertical alignment of the tiles (START|CENTER|END, plus STRETCH on Web). Native: used only without a grid (`numberCols` unset or 1).
 * @param accessibilityLabelledBy {string} Id of the element that labels the group. Web: `aria-labelledby`. Native: forwarded to the view (Android only).
 * @param id {string} Custom id attribute.
 * @param testId {string} Test id: `data-testid` on Web, `testID` on Native only when the grid layout is rendered.
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param className {string} Additional CSS classes.
 */
const CheckboxTiles = forwardRef<CheckboxTilesNativeRef, CheckboxTilesProps>(
  ({ children, align, verticalAlign, numberCols, id, testId, ...others }, ref): JSX.Element => {
    const childArray = useMemo(() => Children.toArray(children).filter(isValidElement), [children])

    const columnCount = useMemo(() => {
      if (!numberCols || numberCols === 1) return null
      if (typeof numberCols === 'number') return numberCols
      if (numberCols.mobile === 1 || numberCols.tablet === 1) return null
      return numberCols.mobile || numberCols.tablet
    }, [numberCols])

    const styles = memoStyles({
      container: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: SpacerSize.TWO,
        justifyContent: getAlignStyle(align),
        alignItems: (verticalAlign && getAlignStyle(verticalAlign)) || (align && getAlignStyle(align)),
      },
      columnWrapper: {
        gap: SpacerSize.TWO,
        marginBottom: SpacerSize.TWO,
      },
    })

    const renderItem = useCallback(
      ({ item, index }: { item: ReactNode; index: number }) => {
        if (!columnCount) return <View style={{ flex: 1 }}>{item}</View>
        const isLastItem = index === childArray.length - 1
        const isOddItem = childArray.length % columnCount !== 0 && isLastItem
        return (
          <View
            style={{
              flex: isOddItem ? 0 : 1,
              width: isOddItem ? `${100 / columnCount}%` : undefined,
            }}
          >
            {item}
          </View>
        )
      },
      [childArray.length, columnCount],
    )

    const keyExtractor = useCallback((_: ReactNode, index: number) => index.toString(), [])

    return (
      <CheckboxTilesContext.Provider value={{ isGrid: columnCount !== null }}>
        {columnCount !== null ? (
          <FlatList
            testID={testId}
            id={id}
            ref={ref as RefObject<FlatList>}
            data={childArray}
            numColumns={columnCount}
            scrollEnabled={false}
            renderItem={renderItem}
            keyExtractor={keyExtractor}
            columnWrapperStyle={[styles.columnWrapper]}
            style={{ overflow: 'visible' }}
            {...others}
          />
        ) : (
          <View id={id} ref={ref as RefObject<View>} style={[styles.container]} {...others}>
            {children}
          </View>
        )}
      </CheckboxTilesContext.Provider>
    )
  },
)

CheckboxTiles.displayName = ComponentName.CheckboxTiles

export default CheckboxTiles
