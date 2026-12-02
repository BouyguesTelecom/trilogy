import { Countdown, CountdownFormat } from "@trilogy-ds/react"

import { ScrollView } from "../components"
import { Wrapper } from "../components/wrapper"

const deadline = new Date(Date.now() + 2 * 86400000 + 4 * 3600000 + 300000)
export default function CountdownScreen() {
  return (
    <ScrollView>
      <Wrapper title="Countdown">
        <Countdown deadline={deadline} />
        <Countdown
          deadline={deadline}
          size="small"
          format={CountdownFormat.DAY_HOUR_MIN}
        />
        <Countdown
          deadline={deadline}
          format={CountdownFormat.MIN_SEC}
          background="brand-subtle"
        />
        <Countdown deadline={deadline} label="Offer ends in" />
      </Wrapper>
    </ScrollView>
  )
}
