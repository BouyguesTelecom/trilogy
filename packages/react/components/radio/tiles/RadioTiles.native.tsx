import { ComponentName } from '@/components/enumsComponentsName'
import { RadioTilesNativeRef, RadioTilesProps } from '@/components/radio/tiles/RadioTilesProps'
import { SpacerSize } from '@/components/spacer'
import { Alignable } from '@/objects/facets/Alignable'
import { ReactNode, RefObject, useCallback, useMemo, Children, forwardRef, isValidElement } from 'react'
import { FlatList, View } from 'react-native'
import { memoStyles } from '@/helpers/memoStyles'
import { RadioTilesContext } from '@/components/radio/tiles/context'

/**
 * RadioTiles Component
 * Radio group displaying RadioTile children, optionally laid out as a grid.
 * @param children {ReactNode} RadioTile elements of the group
 * @param align {Alignable | AlignableValues | Align | AlignValues} Horizontal alignment of the tiles (START|CENTER|END). Native only handles the ALIGNED_START|ALIGNED_CENTER|ALIGNED_END values
 * @param verticalAlign {Alignable | AlignableValues | Align | AlignValues} Vertical alignment of the tiles (START|CENTER|END, plus STRETCH on Web). Native only handles the ALIGNED_START|ALIGNED_CENTER|ALIGNED_END values
 * @param numberCols {GridSize | GridItemSize} Number of grid columns, as a number (1-12) or per breakpoint. Native uses the number, or `mobile` then `tablet`, and shows no grid when the value is 1
 * @param id {string} Id set on the group element
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param accessibilityLabelledBy {string} Id of the element labelling the group, set as `aria-labelledby`
 * @param className {string} Additional CSS classes applied on the group element
 * @param testId {string} Test id set as `data-testid` on the group element
 */
const RadioTiles = forwardRef<RadioTilesNativeRef, RadioTilesProps>(
  ({ id, children, align, verticalAlign, numberCols, ...others }, ref): JSX.Element => {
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
        alignItems:
          (verticalAlign === Alignable.ALIGNED_CENTER && 'center') ||
          (verticalAlign === Alignable.ALIGNED_START && 'flex-start') ||
          (verticalAlign === Alignable.ALIGNED_END && 'flex-end') ||
          undefined,
        justifyContent:
          (align === Alignable.ALIGNED_CENTER && 'center') ||
          (align === Alignable.ALIGNED_START && 'flex-start') ||
          (align === Alignable.ALIGNED_END && 'flex-end') ||
          undefined,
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
      <RadioTilesContext.Provider value={{ isGrid: columnCount !== null }}>
        {columnCount !== null ? (
          <FlatList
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
          <View ref={ref as RefObject<View>} id={id} style={[styles.container]} {...others}>
            {children}
          </View>
        )}
      </RadioTilesContext.Provider>
    )
  },
)

RadioTiles.displayName = ComponentName.RadioTiles

export default RadioTiles
