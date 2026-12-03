import { Fab } from "./fab.web"

const meta: { title: string; component: typeof Fab } = {
  title: "Components/Fab",
  component: Fab,
}
export default meta

const icon = (
  <svg
    width="32"
    height="32"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="10" />
    <path d="M12 16v-4" />
    <path d="M12 8h.01" />
  </svg>
)

export const Basic: { render: () => React.JSX.Element } = {
  render: () => <Fab icon={icon}>New Conversation</Fab>,
}

export const Extended: { render: () => React.JSX.Element } = {
  render: () => (
    <Fab icon={icon} extended>
      New Conversation
    </Fab>
  ),
}

export const DelayAndTimeout: { render: () => React.JSX.Element } = {
  render: () => (
    <Fab icon={icon} delay={500} timeout={3000}>
      New Conversation
    </Fab>
  ),
}

export const IconOnly: { render: () => React.JSX.Element } = {
  render: () => <Fab icon={icon} accessibilityLabel="New conversation" />,
}

export const Placement: { render: () => React.JSX.Element } = {
  render: () => (
    <div style={{ position: "relative", height: 240 }}>
      <Fab icon={icon} placement={{ top: 16, left: 16 }}>
        Top left
      </Fab>
      <Fab icon={icon} placement={{ bottom: 16, right: 16 }}>
        Bottom right
      </Fab>
    </div>
  ),
}

export const Disabled: { render: () => React.JSX.Element } = {
  render: () => (
    <Fab icon={icon} disabled>
      New Conversation
    </Fab>
  ),
}
