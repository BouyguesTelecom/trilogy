import { createContext, useContext, type Context, type Provider } from "react"

import type { BadgeAnchorPlacement } from "./badgeAnchor.types"

type AnchorPlacement = BadgeAnchorPlacement | `${BadgeAnchorPlacement}`

const BadgeAnchorPlacementContext: Context<AnchorPlacement | undefined> =
  createContext<AnchorPlacement | undefined>(undefined)

export const BadgeAnchorPlacementProvider: Provider<
  AnchorPlacement | undefined
> = BadgeAnchorPlacementContext.Provider
export const useBadgeAnchorPlacement = (): AnchorPlacement | undefined =>
  useContext(BadgeAnchorPlacementContext)
