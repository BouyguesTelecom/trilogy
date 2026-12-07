import type { CommonProps } from "@/interfaces/commonProps"

export enum DrawerTitleMarkup {
  h1 = "h1",
  h2 = "h2",
  h3 = "h3",
  h4 = "h4",
  h5 = "h5",
  h6 = "h6",
  p = "p",
  span = "span",
  div = "div",
}

export interface DrawerTitleProps extends CommonProps {
  /** HTML element on Web; defaults to h1. Native retains the header role. */
  markup?: DrawerTitleMarkup | `${DrawerTitleMarkup}`
}
