import {
  forwardRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { clsx } from "@/utils/clsx"

import { useHashClass } from "@/hooks/useHashClass.web"

import type { ModalFooterProps } from "./modalFooter.types"

export const ModalFooter: ForwardRefExoticComponent<
  PropsWithChildren<ModalFooterProps> & RefAttributes<HTMLDivElement>
> = forwardRef<HTMLDivElement, PropsWithChildren<ModalFooterProps>>(
  ({ children, id, testId, className, style }, ref) => {
    const classes = useHashClass(clsx("modal-footer", className))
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
ModalFooter.displayName = "ModalFooter"
