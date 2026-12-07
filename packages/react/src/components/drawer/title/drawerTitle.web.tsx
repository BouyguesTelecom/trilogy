import {
  forwardRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { clsx } from "@/utils/clsx"

import { Title } from "../../title"
import { DrawerTitleMarkup, type DrawerTitleProps } from "./drawerTitle.types"

export const DrawerTitle: ForwardRefExoticComponent<
  PropsWithChildren<DrawerTitleProps> & RefAttributes<HTMLHeadingElement>
> = forwardRef<HTMLHeadingElement, PropsWithChildren<DrawerTitleProps>>(
  (
    { children, id, testId, className, style, markup = DrawerTitleMarkup.h1 },
    ref
  ) => (
    <Title
      ref={ref}
      id={id}
      testId={testId}
      className={clsx("drawer-title", className)}
      style={style}
      size="xxl"
      markup={markup}
    >
      {children}
    </Title>
  )
)
DrawerTitle.displayName = "DrawerTitle"
