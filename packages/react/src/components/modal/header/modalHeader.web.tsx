import {
  forwardRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { clsx } from "@/utils/clsx"

import { useHashClass } from "@/hooks/useHashClass.web"

import type { ModalHeaderProps } from "./modalHeader.types"

export const ModalHeader: ForwardRefExoticComponent<
  PropsWithChildren<ModalHeaderProps> & RefAttributes<HTMLDivElement>
> = forwardRef<HTMLDivElement, PropsWithChildren<ModalHeaderProps>>(
  ({ children, id, testId, className, style }, ref) => {
    const classes = useHashClass(clsx("modal-header", className))
    return (
      <div
        ref={ref}
        id={id}
        data-testid={testId}
        className={classes}
        style={style as React.CSSProperties}
      >
        {children}
      </div>
    )
  }
)
ModalHeader.displayName = "ModalHeader"
