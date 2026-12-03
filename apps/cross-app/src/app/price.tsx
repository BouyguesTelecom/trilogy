import { Price } from "@trilogy-ds/react"

import { ScrollView } from "../components"
import { Wrapper } from "../components/wrapper"

export default function PriceScreen() {
  return (
    <ScrollView>
      <Wrapper title="Price">
        <Price amount={24.99} />
      </Wrapper>

      <Wrapper title="Price sizes">
        {(["base", "md", "lg", "xl", "xxl", "xxxl", "xxxxl"] as const).map(
          (size) => (
            <Price key={size} amount={24.99} size={size} />
          )
        )}
      </Wrapper>

      <Wrapper title="Price cents (auto, always, 01, never)">
        <Price amount={24} />
        <Price amount={24} cents="always" />
        <Price amount={24.01} />
        <Price amount={24.99} cents="never" />
      </Wrapper>

      <Wrapper title="Price with label, old amount, period and mention">
        <Price
          label="From"
          amount={24.99}
          oldAmount={30}
          period="month"
          mention="(1)"
        />
      </Wrapper>

      <Wrapper title="Price inline">
        <Price
          label="From"
          amount={24.99}
          oldAmount={30}
          period="month"
          variant="inline"
        />
        <Price amount={1000} mention="(1)" period="months" variant="inline" />
      </Wrapper>

      <Wrapper title="Price colors">
        {(["primary", "brand", "error", "success"] as const).map((color) => (
          <Price key={color} amount={24.99} color={color} />
        ))}
      </Wrapper>
    </ScrollView>
  )
}
