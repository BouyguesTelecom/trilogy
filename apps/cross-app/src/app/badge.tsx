import { Badge, BadgePlacement } from "@trilogy-ds/react"

import { IconCamera, ScrollView } from "../components"
import { Wrapper } from "../components/wrapper"

const handleBadgeClick = (event: unknown) => console.log("Badge:", event)

export default function BadgeScreen() {
  return (
    <ScrollView>
      <Wrapper title="Default">
        <Badge label={5} />
        <Badge background="error" label="New" />
        <Badge background="accent" label="99+" />
        <Badge background="warning" label={3} />
        <Badge background="brand" label={1} />
      </Wrapper>

      <Wrapper title="Small">
        <Badge size="small" label={5} />
        <Badge size="small" background="error" label="New" />
        <Badge size="small" background="success-subtle" label="99+" />
      </Wrapper>

      <Wrapper title="Icon">
        <Badge background="information" label={<IconCamera />} />
      </Wrapper>

      <Wrapper title="Interactive">
        <Badge label="Open" onClick={handleBadgeClick} />
        <Badge
          label={<IconCamera />}
          accessibilityLabel="Open camera"
          onClick={handleBadgeClick}
        />
      </Wrapper>

      <Wrapper title="Placement">
        {Object.values(BadgePlacement).map((placement) => (
          <Badge
            key={placement}
            label={5}
            size="small"
            background="error"
            placement={placement}
          >
            <IconCamera />
          </Badge>
        ))}
      </Wrapper>
    </ScrollView>
  )
}
