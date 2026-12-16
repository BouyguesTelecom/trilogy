import '@trilogy-ds/styles/dist/default/trilogy-mangled.css'
import { ReactNode } from 'react'

/**
 * StyleComponentMangled Component
 * Wrapper that loads the mangled (hashed class names) Trilogy stylesheet on Web and renders its children as is.
 * @param children {ReactNode} Content rendered inside the component. Native: the stylesheet is not loaded, children are rendered as is.
 */
const StyleComponentMangled = ({ children }: { children: ReactNode }): JSX.Element => {
  return <>{children}</>
}

export default StyleComponentMangled
