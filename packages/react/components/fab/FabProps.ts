import { IconName, IconNameValues } from "@/components/icon"
import { Accessibility } from "@/objects/facets/Accessibility"
import { Clickable } from "@/objects/facets/Clickable"
import { Dev } from "@/objects/facets/Dev"
import { DimensionValue, type TouchableOpacity } from "react-native"
import { CommonProps } from '@/objects/facets/CommonProps'
import { ReactNode } from 'react'

/**
 * Fab Interface
 */
export interface FabProps extends Accessibility, Clickable, Dev, CommonProps {
  /** Label of the fab; Native: only rendered when `extended` is `true` */
  children: string | ReactNode;
  /** Extended mode: shows the label next to the icon */
  extended?: boolean;
  /** Icon displayed inside the button */
  iconName: IconName | IconNameValues;
  /** Uses `position: fixed` instead of `absolute` when an offset is set. Default: `true` */
  fixed?: boolean;
  /** Top offset; a falsy value (including 0) is ignored. Setting any offset positions the button absolutely (fixed on Web when `fixed` is `true`) */
  top?: DimensionValue | number | undefined;
  /** Bottom offset; same rules as `top` */
  bottom?: DimensionValue | number | undefined;
  /** Left offset; same rules as `top` */
  left?: DimensionValue | number | undefined;
  /** Right offset; same rules as `top` */
  right?: DimensionValue | number | undefined;
  /** Disables the button */
  disabled?: boolean;
}

export type FabRef = HTMLButtonElement
export type FabNativeRef = TouchableOpacity
