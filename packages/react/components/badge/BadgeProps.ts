import { BadgePositionEnum, BadgePositionValues } from '@/components/badge/BadgeEnum'
import { View } from 'react-native'
import { Accessibility } from '@/objects/facets/Accessibility'
import { Dev } from '@/objects/facets/Dev'
import { StatusState, StatusStateValues } from '@/objects/facets/Status'
import { Clickable } from '@/objects/facets/Clickable'
import { CommonProps } from '@/objects/facets/CommonProps'
import { Invertable } from '@/objects/facets/Invertable'
import { ReactNode } from 'react'

export interface BadgeProps extends Clickable, Accessibility, Invertable, Dev, CommonProps {
  /** Content the badge is attached to (e.g. Icon). Native: rendered only with `status`, or without `label` and `onClick` */
  children?: ReactNode
  /** Text shown in the badge. Not shown when `status` is set */
  label?: string | number
  /** Position relative to the parent element (top-left|top-right|bottom-left|bottom-right). Native: only used with `status`, default top-left */
  position?: BadgePositionEnum | BadgePositionValues
  /** Shows a status icon instead of the label badge (INFO|SUCCESS|WARNING|ERROR) */
  status?: StatusState | StatusStateValues
  /** Color variant (SUCCESS|INFO|WARNING|ERROR|MAIN|ACCENT). Default (Native): MAIN */
  variant?: BadgeVariant | BadgeVariantValues
}

export type BadgeRef = HTMLSpanElement
export type BadgeNativeRef = View

export enum BadgeVariant {
  SUCCESS = 'SUCCESS',
  INFO = 'INFO',
  WARNING = 'WARNING',
  ERROR = 'ERROR',
  MAIN = 'MAIN',
  ACCENT = 'ACCENT',
}

export type BadgeVariantValues = `${BadgeVariant}`
