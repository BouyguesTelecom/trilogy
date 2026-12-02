import { TooltipContent } from "./content/tooltipContent.web"
import { Tooltip } from "./tooltip.web"
import { TooltipTrigger } from "./trigger/tooltipTrigger.web"

const meta: { title: string; component: typeof Tooltip } = {
  title: "Components/Tooltip",
  component: Tooltip,
}
export default meta
export const Basic: { render: () => React.JSX.Element } = {
  render: () => (
    <div style={{ padding: 80 }}>
      <Tooltip>
        <TooltipTrigger>Hover me</TooltipTrigger>
        <TooltipContent>Lorem ipsum dolor sit amet</TooltipContent>
      </Tooltip>
    </div>
  ),
}
export const Placements: { render: () => React.JSX.Element } = {
  render: () => (
    <div style={{ display: "flex", gap: 200, padding: 120 }}>
      {(["top", "right", "bottom", "left"] as const).map((placement) => (
        <Tooltip key={placement} defaultOpen placement={placement}>
          <TooltipTrigger>{placement}</TooltipTrigger>
          <TooltipContent>Lorem ipsum</TooltipContent>
        </Tooltip>
      ))}
    </div>
  ),
}
export const DelayAndTimeout: { render: () => React.JSX.Element } = {
  render: () => (
    <div style={{ padding: 80 }}>
      <Tooltip delay={300} timeout={3000}>
        <TooltipTrigger>Hover me</TooltipTrigger>
        <TooltipContent>Opens after 300 ms, closes after 3 s</TooltipContent>
      </Tooltip>
    </div>
  ),
}
export const Backgrounds: { render: () => React.JSX.Element } = {
  render: () => (
    <div style={{ display: "flex", gap: 200, padding: 120 }}>
      {(["secondary", "primary-subtle", "success", "error"] as const).map(
        (background) => (
          <Tooltip key={background} defaultOpen>
            <TooltipTrigger>{background}</TooltipTrigger>
            <TooltipContent background={background}>Lorem ipsum</TooltipContent>
          </Tooltip>
        )
      )}
    </div>
  ),
}
