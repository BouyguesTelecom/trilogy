import {
  forwardRef,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type PropsWithChildren,
  type RefAttributes,
} from "react"
import { Text, type StyleProp, type TextStyle } from "react-native"

import { Title } from "../../title/title.native"
import { useDrawerTitleStyles } from "./drawerTitle.styles.native"
import { DrawerTitleMarkup, type DrawerTitleProps } from "./drawerTitle.types"

export const DrawerTitle: ForwardRefExoticComponent<
  PropsWithChildren<DrawerTitleProps> & RefAttributes<ComponentRef<typeof Text>>
> = forwardRef<ComponentRef<typeof Text>, PropsWithChildren<DrawerTitleProps>>(
  ({ children, id, testId, style, markup = DrawerTitleMarkup.h1 }, ref) => {
    const styles = useDrawerTitleStyles()
    return (
      <Title
        ref={ref}
        id={id}
        testId={testId}
        size="xxl"
        markup={markup}
        style={[styles.base.text, style as StyleProp<TextStyle>]}
      >
        {children}
      </Title>
    )
  }
)
DrawerTitle.displayName = "DrawerTitle"
