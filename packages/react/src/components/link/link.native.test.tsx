import { fireEvent, render, screen } from "@testing-library/react-native"
import { Linking, Text } from "react-native"

import { theme } from "../../constants/theme"
import { TrilogyContextProvider } from "../../contexts/trilogyContext.native"
import { TextColor, TextSize } from "../text/text.types"
import { Link } from "./link.native"

describe("Link native", () => {
  const open = jest.spyOn(Linking, "openURL").mockResolvedValue(undefined)
  beforeEach(() => {
    open.mockClear()
  })

  it("renders an underlined primary link that opens its URL", async () => {
    await render(
      <Link href="https://example.com" testId="link" id="link-id">
        Site
      </Link>
    )
    const link = screen.getByRole("link", { name: "Site" })
    expect(link.props.nativeID).toBe("link-id")
    expect(link).toHaveStyle({
      textDecorationLine: "underline",
      color: theme.colors.light.colorPrimary,
    })
    expect(link).not.toHaveStyle({ fontSize: theme.fonts.fontSizeBase })
    await fireEvent.press(link)
    expect(open).toHaveBeenCalledWith("https://example.com")
  })

  it("uses to as the destination without a router", async () => {
    await render(<Link to="myapp://home">Home</Link>)
    await fireEvent.press(screen.getByRole("link"))
    expect(open).toHaveBeenCalledWith("myapp://home")
  })

  it("passes the press event and lets the consumer cancel the navigation", async () => {
    let prevented = false
    const pressEvent = {
      preventDefault: () => {
        prevented = true
      },
      isDefaultPrevented: () => prevented,
      stopPropagation: jest.fn(),
    }
    const onClick = jest.fn((event: { preventDefault: () => void }) =>
      event.preventDefault()
    )
    await render(
      <Link href="https://example.com" onClick={onClick}>
        Site
      </Link>
    )
    await fireEvent.press(screen.getByRole("link"), pressEvent)
    expect(onClick).toHaveBeenCalledWith(
      expect.objectContaining({ isDefaultPrevented: expect.any(Function) })
    )
    expect(open).not.toHaveBeenCalled()
  })

  it("hands the destination to a router component instead of opening it", async () => {
    const Router = ({
      href,
      children,
      ...rest
    }: {
      href?: string
      children?: React.ReactNode
    }) => (
      <Text {...rest} testID="router" accessibilityHint={href}>
        {children}
      </Text>
    )
    await render(
      <Link to="/home" routerLink={Router}>
        Home
      </Link>
    )
    const router = screen.getByTestId("router")
    expect(router.props.accessibilityHint).toBe("/home")
    await fireEvent.press(router)
    expect(open).not.toHaveBeenCalled()
  })

  it.each(Object.values(TextSize))("applies the %s size", async (size) => {
    await render(
      <Link href="/" size={size} testId="link">
        Docs
      </Link>
    )
    expect(screen.getByTestId("link")).toHaveStyle({
      fontSize: expect.any(Number),
    })
  })

  it.each(Object.values(TextColor))("applies the %s color", async (color) => {
    await render(
      <TrilogyContextProvider mode="dark">
        <Link href="/" color={color} testId="link">
          Docs
        </Link>
      </TrilogyContextProvider>
    )
    const key =
      `color${color.charAt(0).toUpperCase()}${color.slice(1)}` as keyof typeof theme.colors.dark
    expect(screen.getByTestId("link")).toHaveStyle({
      color: theme.colors.dark[key],
    })
  })

  it("sits inside a text and names an icon-only link", async () => {
    await render(
      <Text testID="parent">
        Read the{" "}
        <Link href="/" accessibilityLabel="Documentation">
          <Text>icon</Text>
        </Link>
      </Text>
    )
    expect(screen.getByRole("link", { name: "Documentation" })).toBeTruthy()
  })

  it("keeps caller styles last", async () => {
    await render(
      <Link href="/" testId="link" style={{ opacity: 0.5 }}>
        Docs
      </Link>
    )
    expect(screen.getByTestId("link")).toHaveStyle({ opacity: 0.5 })
  })
})
