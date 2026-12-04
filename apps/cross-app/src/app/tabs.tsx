import { useState } from "react"
import {
  Sticker,
  Tab,
  TabList,
  TabPanel,
  TabPanels,
  Tabs,
  Text,
  type InteractionEvent,
} from "@trilogy-ds/react"
import { View } from "react-native"

import { IconCamera, ScrollView } from "../components"
import { Wrapper } from "../components/wrapper"

export default function TabsScreen() {
  const [value, setValue] = useState<string | number>("billing")
  const [status, setStatus] = useState("Nothing yet")
  return (
    <ScrollView>
      <Wrapper title="Tabs">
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
      </Wrapper>

      <Wrapper title="Tabs controlled, with values">
        <Tabs value={value} onValueChange={setValue}>
          <TabList accessibilityLabel="Account sections">
            <Tab value="profile">Profile</Tab>
            <Tab value="billing">Billing</Tab>
          </TabList>
          <TabPanels>
            <TabPanel value="billing">
              <Text>Your invoices and payment method.</Text>
            </TabPanel>
            <TabPanel value="profile">
              <Text>Your profile.</Text>
            </TabPanel>
          </TabPanels>
        </Tabs>
        <Text>Selected: {String(value)}</Text>
      </Wrapper>

      <Wrapper title="TabList align">
        {(["start", "center", "end"] as const).map((align) => (
          <Tabs key={align}>
            <TabList align={align} accessibilityLabel={align}>
              <Tab>Profile</Tab>
              <Tab>Billing</Tab>
            </TabList>
          </Tabs>
        ))}
      </Wrapper>

      <Wrapper title="TabList fullWidth">
        <Tabs>
          <TabList fullWidth accessibilityLabel="Account sections">
            <Tab>Profile</Tab>
            <Tab>Billing</Tab>
            <Tab>Security</Tab>
          </TabList>
        </Tabs>
      </Wrapper>

      <Wrapper title="Tab with an icon, a badge and disabled">
        <Tabs>
          <TabList accessibilityLabel="Account sections">
            <Tab>
              <IconCamera />
              Profile
            </Tab>
            <Tab>
              <Sticker size="small">New</Sticker>
              <IconCamera />
              Billing
            </Tab>
            <Tab disabled>
              <IconCamera />
              Security
            </Tab>
          </TabList>
        </Tabs>
      </Wrapper>

      <Wrapper title="TabList color inverse">
        <View style={{ padding: 16, backgroundColor: "#0a2c3f" }}>
          <Tabs>
            <TabList color="inverse" accessibilityLabel="Account sections">
              <Tab>
                <IconCamera />
                Profile
              </Tab>
              <Tab>
                <IconCamera />
                Billing
              </Tab>
              <Tab>
                <IconCamera />
                Security
              </Tab>
            </TabList>
          </Tabs>
        </View>
      </Wrapper>

      <Wrapper title="TabList overflow (arrows)">
        <Tabs>
          <TabList accessibilityLabel="Account sections">
            <Tab>Profile</Tab>
            <Tab>Billing</Tab>
            <Tab>Security</Tab>
            <Tab>Notifications</Tab>
            <Tab>Integrations</Tab>
            <Tab>Preferences</Tab>
          </TabList>
        </Tabs>
      </Wrapper>

      <Wrapper title="Tabs onValueChange receives the event">
        <Tabs
          onValueChange={(next: string | number, event: InteractionEvent) =>
            setStatus(
              `value: ${next}, ${event ? "with event" : "without event"}`
            )
          }
        >
          <TabList accessibilityLabel="Account sections">
            <Tab>Profile</Tab>
            <Tab>Billing</Tab>
          </TabList>
        </Tabs>
        <Text>{status}</Text>
      </Wrapper>
    </ScrollView>
  )
}
