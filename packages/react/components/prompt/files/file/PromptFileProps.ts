import { ClickEvent } from '@/events/OnClickEvent'
import { Accessibility } from '@/objects/facets/Accessibility'
import { CommonProps } from '@/objects/facets/CommonProps'
import { Dev } from '@/objects/facets/Dev'
import { View } from 'react-native'

export interface PromptFileProps extends Accessibility, Dev, CommonProps {
  /** File type. `image` displays an image preview, any other value displays a document card showing this type */
  type?: 'image' | string
  /** Display name of the file, also the alternative text of the image preview */
  name: string
  /** Source of the image preview, only used when `type` is `image` */
  src: string | number
  /** Called with the click (Web) or press (Native) event when the delete icon is clicked */
  onDelete?: ClickEvent
}

export type PromptFileRef = HTMLDivElement
export type PromptFileNativeRef = View
