import { useEffect } from "react"
import { nativeThemeFonts } from "@/theme/native-fonts"
import { OverlayPortalProvider } from "@trilogy-ds/react"
import { useFonts } from "expo-font"
import { Stack } from "expo-router"
import * as SplashScreen from "expo-splash-screen"
import { Text } from "react-native"
import { GestureHandlerRootView } from "react-native-gesture-handler"

SplashScreen.preventAutoHideAsync()

export default function TabLayout() {
  const [themeLoaded, themeError] = useFonts(nativeThemeFonts)
  const error = themeError

  useEffect(() => {
    if (themeLoaded || error) void SplashScreen.hideAsync()
  }, [themeLoaded, error])

  if (error)
    return <Text>Impossible de charger les polices : {error.message}</Text>
  if (!themeLoaded) return null

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <OverlayPortalProvider>
        <Stack />
      </OverlayPortalProvider>
    </GestureHandlerRootView>
  )
}
