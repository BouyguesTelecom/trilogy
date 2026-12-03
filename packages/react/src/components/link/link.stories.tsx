import { Text } from "../text/text.web"
import { Link } from "./link.web"

const meta: { title: string; component: typeof Link } = {
  title: "Components/Link",
  component: Link,
}
export default meta

const icon = (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M15 3h6v6" />
    <path d="M10 14 21 3" />
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
  </svg>
)

export const Basic: { render: () => React.JSX.Element } = {
  render: () => <Link href="https://example.com">Link</Link>,
}

export const InsideText: { render: () => React.JSX.Element } = {
  render: () => (
    <Text size="base">
      Read the <Link href="https://example.com">documentation</Link> first.
    </Text>
  ),
}

export const Colors: { render: () => React.JSX.Element } = {
  render: () => (
    <div style={{ display: "flex", gap: 16 }}>
      {(["primary", "secondary", "brand", "error"] as const).map((color) => (
        <Link key={color} href="https://example.com" color={color}>
          {color}
        </Link>
      ))}
    </div>
  ),
}

export const Sizes: { render: () => React.JSX.Element } = {
  render: () => (
    <div style={{ display: "flex", gap: 16, alignItems: "baseline" }}>
      {(["xs", "base", "lg", "xxl"] as const).map((size) => (
        <Link key={size} href="https://example.com" size={size}>
          {size}
        </Link>
      ))}
    </div>
  ),
}

export const WithIcon: { render: () => React.JSX.Element } = {
  render: () => (
    <Link href="https://example.com" blank>
      Open the site {icon}
    </Link>
  ),
}
