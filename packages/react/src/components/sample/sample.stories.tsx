import { Sample } from "./sample.web"

const meta: { title: string; component: typeof Sample } = {
  title: "Components/Sample",
  component: Sample,
}
export default meta

export const Basic: { render: () => React.JSX.Element } = {
  render: () => <Sample>name@example.com</Sample>,
}
