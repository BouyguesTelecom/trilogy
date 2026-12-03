import { Price } from "./price.web"

const meta: { title: string; component: typeof Price } = {
  title: "Components/Price",
  component: Price,
}
export default meta

export const Basic: { render: () => React.JSX.Element } = {
  render: () => <Price amount={24.99} />,
}

export const Sizes: { render: () => React.JSX.Element } = {
  render: () => (
    <div style={{ display: "flex", gap: 24, alignItems: "flex-end" }}>
      {(["base", "md", "lg", "xl", "xxl", "xxxl", "xxxxl"] as const).map(
        (size) => (
          <Price key={size} amount={24.99} size={size} />
        )
      )}
    </div>
  ),
}

export const Cents: { render: () => React.JSX.Element } = {
  render: () => (
    <div style={{ display: "flex", gap: 24 }}>
      <Price amount={24} />
      <Price amount={24} cents="always" />
      <Price amount={24.01} />
      <Price amount={24.99} cents="never" />
    </div>
  ),
}

export const Complete: { render: () => React.JSX.Element } = {
  render: () => (
    <Price
      label="From"
      amount={24.99}
      oldAmount={30}
      period="month"
      mention="(1)"
    />
  ),
}

export const Inline: { render: () => React.JSX.Element } = {
  render: () => (
    <Price
      label="From"
      amount={24.99}
      oldAmount={30}
      period="month"
      mention="(1)"
      variant="inline"
    />
  ),
}
