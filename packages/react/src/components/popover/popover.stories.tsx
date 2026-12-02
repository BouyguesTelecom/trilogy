import { PopoverContent } from "./content/popoverContent.web"
import { Popover } from "./popover.web"
import { PopoverTrigger } from "./trigger/popoverTrigger.web"

const meta: { title: string; component: typeof Popover } = {
  title: "Components/Popover",
  component: Popover,
}
export default meta
export const Basic: { render: () => React.JSX.Element } = {
  render: () => (
    <Popover>
      <PopoverTrigger>Open Popover</PopoverTrigger>
      <PopoverContent>Popover content</PopoverContent>
    </Popover>
  ),
}
export const ElementTrigger: { render: () => React.JSX.Element } = {
  render: () => (
    <Popover defaultOpen>
      <PopoverTrigger>
        <button type="button">Details</button>
      </PopoverTrigger>
      <PopoverContent>Popover content</PopoverContent>
    </Popover>
  ),
}
