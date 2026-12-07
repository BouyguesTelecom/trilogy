import { useState } from "react"

import { Textarea } from "./textarea.web"

const meta: { title: string; component: typeof Textarea } = { title: "Components/Textarea", component: Textarea }
export default meta

export const Basic: { render: () => React.JSX.Element } = {
  render: () => <Textarea label="Message" rows={4} />,
}
export const Counter: { render: () => React.JSX.Element } = {
  render: () => (
    <Textarea
      label="Message"
      sample="Up to 150 characters"
      maxLength={150}
      help="Keep it brief."
    />
  ),
}
export const Error: { render: () => React.JSX.Element } = {
  render: () => (
    <Textarea
      label="Message"
      status="error"
      help="Enter a message."
      required
    />
  ),
}
export const Disabled: { render: () => React.JSX.Element } = {
  render: () => (
    <Textarea
      label="Message"
      disabled
      placeholder="Unavailable"
      maxLength={150}
    />
  ),
}
const ControlledExample = () => {
  const [value, setValue] = useState("")
  return <Textarea label="Message" value={value} onChange={setValue} maxLength={150} />
}
export const Controlled: { render: () => React.JSX.Element } = {
  render: () => <ControlledExample />,
}