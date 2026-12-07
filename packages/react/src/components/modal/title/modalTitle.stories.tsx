import type { ComponentProps } from "react"

import { ModalTitleMarkup } from "./modalTitle.types"
import { ModalTitle } from "./modalTitle.web"

type ModalTitleArgs = ComponentProps<typeof ModalTitle>

const meta: {
  title: string
  component: typeof ModalTitle
  args: ModalTitleArgs
  argTypes: Record<string, { control: string; options: string[] }>
} = {
  title: "Components/Modal/ModalTitle",
  component: ModalTitle,
  args: { children: "Modal title" },
  argTypes: {
    markup: { control: "select", options: Object.values(ModalTitleMarkup) },
  },
}

export default meta

export const Default: { args?: ModalTitleArgs } = {}
export const HeadingTwo: { args?: ModalTitleArgs } = {
  args: { markup: ModalTitleMarkup.h2 },
}
