import { useEffect } from "react"
import { nativeThemeFonts } from "@/theme/native-fonts"
import { nativeIconFonts } from "@/theme/native-icons"
import {
  DropdownPortalProvider,
  PopoverPortalProvider,
} from "@trilogy-ds/react"
import { useFonts } from "expo-font"
import { Stack } from "expo-router"
import * as SplashScreen from "expo-splash-screen"
import { Text } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"

SplashScreen.preventAutoHideAsync()

export default function TabLayout() {
  const { top } = useSafeAreaInsets()
  const [themeLoaded, themeError] = useFonts(nativeThemeFonts)
  const [iconsLoaded, iconsError] = useFonts(nativeIconFonts)
  const loaded = themeLoaded && iconsLoaded
  const error = themeError ?? iconsError

  useEffect(() => {
    if (loaded || error) void SplashScreen.hideAsync()
  }, [loaded, error])

  if (error)
    return <Text>Impossible de charger les polices : {error.message}</Text>
  if (!loaded) return null

  return (
    <DropdownPortalProvider>
      <PopoverPortalProvider>
        <Stack
          screenOptions={{
            contentStyle: {
              paddingTop: top,
            },
          }}
        />
      </PopoverPortalProvider>
    </DropdownPortalProvider>
  )
}
