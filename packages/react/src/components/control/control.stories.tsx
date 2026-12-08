import { Control } from "./control.web"

const meta: { title: string; component: typeof Control } = {
  title: "Components/Control",
  component: Control,
}
export default meta

export const Basic: { render: () => React.JSX.Element } = {
  render: () => (
    <Control>
      <input aria-label="Email" />
    </Control>
  ),
}

export const Validation: { render: () => React.JSX.Element } = {
  render: () => (
    <div style={{ display: "grid", gap: 8 }}>
      <Control status="success">
        <input aria-label="Success" />
      </Control>
      <Control status="warning">
        <input aria-label="Warning" />
      </Control>
      <Control status="error">
        <input aria-label="Error" />
      </Control>
      <Control disabled>
        <input aria-label="Disabled" disabled />
      </Control>
    </div>
  ),
}
