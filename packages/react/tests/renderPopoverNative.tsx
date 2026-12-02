import type { ReactElement } from "react"
import { render } from "@testing-library/react-native"

import { PopoverPortalProvider } from "../src/components/popover/portalProvider/popoverPortalProvider.native"

export function renderPopoverNative(
  element: ReactElement
): ReturnType<typeof render> {
  return render(
    <PopoverPortalProvider testId="popover-portal-root">
      {element}
    </PopoverPortalProvider>
  )
}
