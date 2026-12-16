import { SafeAreaView } from 'react-native'
import { CommonProps } from '@/objects/facets/CommonProps'
import { Dev } from '@/objects/facets/Dev'

/**
 * Otp Interface
 */
export interface OtpProps extends CommonProps, Dev {
  /** Initial code (Native: also re-synchronized when it changes) */
  value?: string
  /** Number of digits. Default: 6 */
  length?: number
  /** Disables the input */
  disabled?: boolean
  /** Displays the error state */
  error?: boolean
  /** Help or error message displayed below the code (Web only) */
  help?: string
  /** Called with the complete code once every digit is filled */
  onCompleted?: (code?: string) => void
  /** Called with the focus state (`true` on click on Web, `true`/`false` on focus/blur on Native) */
  onFocus?: (focused: boolean) => void
  /** Called with the current code on change */
  onChange?: (code?: string) => void
  /** Highlights the border of the remaining empty digit boxes with the main color (Native only) */
  activated?: boolean
  /** Label displayed above the code */
  label?: string
  /** Focuses the first digit on mount (Web only) */
  autoFocus?: boolean
}

export type OtpRef = HTMLDivElement
export type OtpNativeRef = SafeAreaView
