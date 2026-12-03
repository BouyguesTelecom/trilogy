import {
  ProgressCircle,
  ProgressCircleContent,
  ProgressCircleItem,
  ProgressCircleItems,
  ProgressCircleLabel,
  ProgressCircleValue,
} from "@trilogy-ds/react"

import { ScrollView } from "../components"
import { Wrapper } from "../components/wrapper"

const gigabytes = (value: number) => `${value} Go`

export default function ProgressCircleScreen() {
  return (
    <ScrollView>
      <Wrapper title="ProgressCircle">
        <ProgressCircle value={56} />
      </Wrapper>

      <Wrapper title="ProgressCircle full anatomy">
        <ProgressCircle size="large" max={50} getValueText={gigabytes}>
          <ProgressCircleItems>
            <ProgressCircleItem value={10} />
            <ProgressCircleItem value={5} color="information" />
            <ProgressCircleItem value={10} color="success" />
          </ProgressCircleItems>
          <ProgressCircleContent>
            <ProgressCircleValue />
            <ProgressCircleLabel>/50 Go</ProgressCircleLabel>
          </ProgressCircleContent>
        </ProgressCircle>
      </Wrapper>

      <Wrapper title="ProgressCircle sizes">
        {(["small", "default", "large"] as const).map((size) => (
          <ProgressCircle
            key={size}
            value={25}
            max={50}
            size={size}
            getValueText={gigabytes}
          >
            <ProgressCircleContent>
              <ProgressCircleValue />
              <ProgressCircleLabel>/50 Go</ProgressCircleLabel>
            </ProgressCircleContent>
          </ProgressCircle>
        ))}
      </Wrapper>

      <Wrapper title="ProgressCircle stacked">
        <ProgressCircle>
          <ProgressCircleItems>
            <ProgressCircleItem value={15} />
            <ProgressCircleItem value={15} color="information" />
            <ProgressCircleItem value={15} color="success" />
            <ProgressCircleItem value={30} color="warning" />
          </ProgressCircleItems>
          <ProgressCircleContent>
            <ProgressCircleValue />
          </ProgressCircleContent>
        </ProgressCircle>
      </Wrapper>

      <Wrapper title="ProgressCircle colors">
        {(
          [
            "primary",
            "secondary",
            "information",
            "accent",
            "success",
            "warning",
            "error",
            "brand",
          ] as const
        ).map((color) => (
          <ProgressCircle key={color} value={50} color={color} size="small" />
        ))}
      </Wrapper>
    </ScrollView>
  )
}
