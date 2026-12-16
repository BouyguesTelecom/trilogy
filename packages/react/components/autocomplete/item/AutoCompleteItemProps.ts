import { Item } from "@/components/autocomplete/AutoCompleteProps"
import { CommonProps } from '@/objects/facets/CommonProps'
import { ReactNode } from 'react'

export interface AutoCompleteItemProps<T extends string | Item<unknown> = string> extends CommonProps{
  /** Content of the item */
  children?: string | ReactNode
  /** Called with `item` when the item is clicked */
  suggestionSelected?: (value: T) => void
  /** React list key, not read by the component */
  key?: number
  /** Highlights the item as the active suggestion */
  active?:boolean
  /** Test id (`data-testid` on Web, `testID` on Native) */
  testId?: string
  /** Item value, a string or a `{ label, data }` item */
  item: T
  /** Called without arguments when the item is pressed */
  onSelect?: () => void
}
