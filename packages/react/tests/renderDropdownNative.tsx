import type { ReactElement } from "react"
import { render } from "@testing-library/react-native"

import { DropdownPortalProvider } from "../src/components/dropdown/portalProvider/dropdownPortalProvider.native"

export function renderDropdownNative(
  element: ReactElement
): ReturnType<typeof render> {
  return render(
    <DropdownPortalProvider testId="dropdown-portal-root">
      {element}
    </DropdownPortalProvider>
  )
}
