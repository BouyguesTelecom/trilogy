import {
  forwardRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { clsx } from "@/utils/clsx"

import { useHashClass } from "@/hooks/useHashClass.web"

import type { ModalBodyProps } from "./modalBody.types"

export const ModalBody: ForwardRefExoticComponent<
  PropsWithChildren<ModalBodyProps> & RefAttributes<HTMLDivElement>
> = forwardRef<HTMLDivElement, PropsWithChildren<ModalBodyProps>>(
  ({ children, id, testId, className, style }, ref) => {
    const classes = useHashClass(clsx("modal-body", className))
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
ModalBody.displayName = "ModalBody"
