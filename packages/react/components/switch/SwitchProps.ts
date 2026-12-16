import { StatusProps } from '@/objects/facets/Status'
import { CommonProps } from '@/objects/facets/CommonProps'
import { Switch } from 'react-native'
import { Dev } from '@/objects/facets/Dev'

export interface SwitchChangeEvent {
  /** Whether the switch is on */
  switchState: boolean
  /** Name of the switch */
  switchName: string
}

type SwitchEventHandler = (event: SwitchChangeEvent) => void

export interface SwitchProps extends StatusProps, CommonProps, Dev {
  /** Whether the switch is on */
  checked?: boolean
  /** Called with `{ switchState, switchName }` on change */
  onChange?: SwitchEventHandler
  /** Called with `{ switchState, switchName }` when the switch is clicked (Web only) */
  onClick?: SwitchEventHandler
  /** Text of the label linked to the switch (Web only) */
  label?: string
  /** Disables interaction and greys the switch */
  disabled?: boolean
  /** Prevents the user from toggling the switch */
  readonly?: boolean
  /** Value of the underlying checkbox input (Web only) */
  value?: string
  /** Switch name, also returned as `switchName` */
  name?: string
  /** Reverses the position of the switch and the label (Web only) */
  reversed?: boolean
  /** Makes the switch take the full width (Web only) */
  fullWidth?: boolean
}

export type SwitchRef = HTMLDivElement
export type SwitchNativeRef = Switch
