import type { ReactElement } from "react"
import { render } from "@testing-library/react-native"

import { OverlayPortalProvider } from "../src/components/overlayPortalProvider/overlayPortalProvider.native"

export function renderOverlayNative(
  element: ReactElement
): ReturnType<typeof render> {
  return render(
    <OverlayPortalProvider testId="overlay-portal-root">
      {element}
    </OverlayPortalProvider>
  )
}
