import {
  Children,
  createContext,
  createElement,
  isValidElement,
  useContext,
  type Context,
  type ElementType,
  type ReactNode,
} from "react"

/** Position of a `Tab` among the tabs of its list, or of a `TabPanel` among the panels. */
export const TabsIndexContext: Context<number> = createContext<number>(-1)

export const useTabsIndex = (): number => useContext(TabsIndexContext)

/** Wraps each child of the given type with its position, so a tab and a panel without `value` find each other by order. */
export function withTabsIndex(
  children: ReactNode,
  type: ElementType
): ReactNode[] {
  let index = 0
  return Children.toArray(children).map((child) =>
    isValidElement(child) && child.type === type
      ? createElement(
          TabsIndexContext.Provider,
          { key: child.key ?? undefined, value: index++ },
          child
        )
      : child
  )
}
