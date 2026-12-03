import { ScrollView as RNScrollView } from "react-native"

export const ScrollView = ({ children }: { children: React.ReactNode }) => {
  return (
    <RNScrollView
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={{ flexGrow: 1, padding: 16, gap: 12 }}
    >
      {children}
    </RNScrollView>
  )
}
