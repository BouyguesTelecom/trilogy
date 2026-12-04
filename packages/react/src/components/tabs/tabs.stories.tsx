import { useState } from "react"

import { Sticker } from "../sticker/sticker.web"
import { Text } from "../text/text.web"
import { TabList } from "./list/tabList.web"
import { TabPanel } from "./panel/tabPanel.web"
import { TabPanels } from "./panels/tabPanels.web"
import { Tab } from "./tab/tab.web"
import { Tabs } from "./tabs.web"

const meta: { title: string; component: typeof Tabs } = {
  title: "Components/Tabs",
  component: Tabs,
}
export default meta

const Icon = () => (
  <svg
    width="32"
    height="32"
    viewBox="0 0 32 32"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M16 5 L28 26 L4 26 Z M16 12 L16 18 M16 22 L16 22.01" />
  </svg>
)

export const Basic: { render: () => React.JSX.Element } = {
  render: () => (
    <Tabs>
      <TabList accessibilityLabel="Account sections">
        <Tab>Profile</Tab>
        <Tab>Billing</Tab>
        <Tab>Security</Tab>
      </TabList>
      <TabPanels>
        <TabPanel>
          <Text>Your profile.</Text>
        </TabPanel>
        <TabPanel>
          <Text>Your invoices and payment method.</Text>
        </TabPanel>
        <TabPanel>
          <Text>Your password and devices.</Text>
        </TabPanel>
      </TabPanels>
    </Tabs>
  ),
}

const ControlledExample = () => {
  const [value, setValue] = useState<string | number>("billing")
  return (
    <Tabs value={value} onValueChange={setValue}>
      <TabList accessibilityLabel="Account sections">
        <Tab value="profile">Profile</Tab>
        <Tab value="billing">Billing</Tab>
      </TabList>
      <TabPanels>
        <TabPanel value="profile">
          <Text>Your profile.</Text>
        </TabPanel>
        <TabPanel value="billing">
          <Text>Your invoices and payment method.</Text>
        </TabPanel>
      </TabPanels>
    </Tabs>
  )
}

export const Controlled: { render: () => React.JSX.Element } = {
  render: () => <ControlledExample />,
}

export const Align: { render: () => React.JSX.Element } = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      {(["start", "center", "end"] as const).map((align) => (
        <Tabs key={align}>
          <TabList align={align} accessibilityLabel={align}>
            <Tab>Profile</Tab>
            <Tab>Billing</Tab>
          </TabList>
        </Tabs>
      ))}
    </div>
  ),
}

export const FullWidth: { render: () => React.JSX.Element } = {
  render: () => (
    <Tabs>
      <TabList fullWidth accessibilityLabel="Account sections">
        <Tab>Profile</Tab>
        <Tab>Billing</Tab>
        <Tab>Security</Tab>
      </TabList>
    </Tabs>
  ),
}

export const IconAndBadge: { render: () => React.JSX.Element } = {
  render: () => (
    <Tabs>
      <TabList accessibilityLabel="Account sections">
        <Tab>
          <Icon />
          Profile
        </Tab>
        <Tab>
          <Sticker size="small">New</Sticker>
          <Icon />
          Billing
        </Tab>
        <Tab disabled>
          <Icon />
          Security
        </Tab>
      </TabList>
    </Tabs>
  ),
}

export const Inverse: { render: () => React.JSX.Element } = {
  render: () => (
    <div style={{ padding: 16, background: "#0a2c3f" }}>
      <Tabs>
        <TabList color="inverse" accessibilityLabel="Account sections">
          <Tab>
            <Icon />
            Profile
          </Tab>
          <Tab>
            <Icon />
            Billing
          </Tab>
          <Tab>
            <Icon />
            Security
          </Tab>
        </TabList>
      </Tabs>
    </div>
  ),
}

export const Overflow: { render: () => React.JSX.Element } = {
  render: () => (
    <div style={{ width: 280 }}>
      <Tabs>
        <TabList accessibilityLabel="Account sections">
          <Tab>Profile</Tab>
          <Tab>Billing</Tab>
          <Tab>Security</Tab>
          <Tab>Notifications</Tab>
          <Tab>Integrations</Tab>
        </TabList>
      </Tabs>
    </div>
  ),
}
