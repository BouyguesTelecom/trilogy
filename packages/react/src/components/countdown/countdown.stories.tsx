import type { ComponentProps } from "react"

import { CountdownFormat, CountdownSize } from "./countdown.types"
import { Countdown } from "./countdown.web"

type Args = ComponentProps<typeof Countdown>
const meta: {
  title: string
  component: typeof Countdown
  args: Args
  argTypes: Record<string, { control: string; options: string[] }>
} = {
  title: "Components/Countdown",
  component: Countdown,
  args: { deadline: new Date(Date.now() + 1000 * 60 * 60 * 26) },
  argTypes: {
    size: { control: "select", options: Object.values(CountdownSize) },
    format: { control: "select", options: Object.values(CountdownFormat) },
  },
}
export default meta
export const Default: { args?: Partial<Args> } = {}
export const Small: { args?: Partial<Args> } = {
  args: { size: CountdownSize.small },
}
export const DaysHoursMinutes: { args?: Partial<Args> } = {
  args: { format: CountdownFormat.DAY_HOUR_MIN },
}
