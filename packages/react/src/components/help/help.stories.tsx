import { HelpStatus } from "./help.types"
import { Help } from "./help.web"

const meta: { title: string; component: typeof Help } = {
  title: "Components/Help",
  component: Help,
}
export default meta

export const Basic: { render: () => React.JSX.Element } = {
  render: () => <Help>Use your work address.</Help>,
}

export const Validation: { render: () => React.JSX.Element } = {
  render: () => (
    <div style={{ display: "grid", gap: 8 }}>
      {Object.values(HelpStatus).map((status) => (
        <Help key={status} status={status}>
          {status} message
        </Help>
      ))}
      <Help disabled>Disabled message</Help>
    </div>
  ),
}
