import type { ComponentProps, ReactElement } from "react"

import { BackgroundColors } from "../../interfaces/backgroundColors"
import { BadgePlacement, BadgeSize } from "./badge.types"
import { Badge } from "./badge.web"

type BadgeArgs = ComponentProps<typeof Badge>
type BadgeStory = { args?: BadgeArgs; render?: () => ReactElement }
const meta: {
  title: string
  component: typeof Badge
  args: BadgeArgs
  argTypes: Record<string, { control: string; options?: string[] }>
} = {
  title: "Components/Badge",
  component: Badge,
  args: { label: "5" },
  argTypes: {
    size: { control: "select", options: Object.values(BadgeSize) },
    background: { control: "select", options: Object.values(BackgroundColors) },
    placement: { control: "select", options: Object.values(BadgePlacement) },
  },
}
export default meta
export const Default: BadgeStory = {}
export const Small: BadgeStory = { args: { size: BadgeSize.small } }
export const Error: BadgeStory = {
  args: { background: BackgroundColors.error, label: "99+" },
}
const handleClick = (event: unknown) => console.log(event)
export const Interactive: BadgeStory = {
  args: { label: "Open", onClick: handleClick },
}
export const OnAnElement: BadgeStory = {
  render: () => (
    <Badge placement="top-right" label="5" background="error">
      <span>Inbox</span>
    </Badge>
  ),
}
