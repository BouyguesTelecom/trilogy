import { render, screen } from "@testing-library/react-native"
import { Text } from "react-native"

import { InputGroupAddOn } from "./inputGroupAddOn.native"

describe("InputGroupAddOn native", () => {
  it("renders content and applies a caller style", async () => {
    await render(
      <InputGroupAddOn testId="addon" style={{ paddingHorizontal: 20 }}>
        <Text>EUR</Text>
      </InputGroupAddOn>
    )
    expect(screen.getByText("EUR")).toBeTruthy()
    expect(screen.getByTestId("addon")).toHaveStyle({ paddingHorizontal: 20 })
  })
})
