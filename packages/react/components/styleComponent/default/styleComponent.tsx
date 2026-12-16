import '@trilogy-ds/styles/dist/default/trilogy.css'
import { ReactNode } from 'react'

/**
 * StyleComponent Component
 * Wrapper that loads the default Trilogy stylesheet on Web and renders its children as is.
 * @param children {ReactNode} Content rendered inside the component. Native: the stylesheet is not loaded, children are rendered as is.
 */
const StyleComponent = ({ children }: { children: ReactNode }): JSX.Element => {
  return <>{children}</>
}

export default StyleComponent
