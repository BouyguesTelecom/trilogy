import { CommonProps } from '@/objects/facets/CommonProps'
import { ReactNode } from 'react'

export interface AutoCompleteMenuProps extends CommonProps {
  /** Menu items (AutoCompleteItem components) */
  children?: ReactNode
  /** Suggestions displayed in the list */
  suggestions?: string[]
  /** Called with the suggestion when it is pressed */
  handleSelectItem?: (text: string) => void
  /** Absolute position of the menu */
  absolute?: boolean
  /** Test id set as `data-testid` */
  testId?: string
  /** Full width of the menu */
  fullwidth?: boolean
}
