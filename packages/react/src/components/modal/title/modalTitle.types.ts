import type { CommonProps } from "@/interfaces/commonProps"

/** HTML element used for the modal title on Web. */
export enum ModalTitleMarkup {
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

export interface ModalTitleProps extends CommonProps {
  /** HTML element on Web: `h1`–`h6`, `p`, `span` or `div`; defaults to `h1`. Native retains the header role. */
  markup?: ModalTitleMarkup | `${ModalTitleMarkup}`
}
