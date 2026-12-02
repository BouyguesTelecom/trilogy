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
export const Placements: { render: () => React.JSX.Element } = {
  render: () => (
    <div style={{ display: "flex", gap: 160, padding: 160 }}>
      {(["top", "right", "bottom", "left"] as const).map((placement) => (
        <Popover key={placement} defaultOpen placement={placement}>
          <PopoverTrigger>{placement}</PopoverTrigger>
          <PopoverContent>Popover content</PopoverContent>
        </Popover>
      ))}
    </div>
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
