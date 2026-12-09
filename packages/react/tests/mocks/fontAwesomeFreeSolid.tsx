import { View } from "react-native"

// The real icon renders a font glyph that pollutes accessible names in unit tests.
export const FontAwesomeFreeSolid = ({ name }: { name: string }) => (
  <View testID={`icon-${name}`} />
)
