import { useState } from "react"
import { View } from "react-native"

export type SharedValue<T> = {
  value: T
  get: () => T
  set: (next: T) => void
}

export const useSharedValue = <T,>(initial: T): SharedValue<T> => {
  const [shared] = useState<SharedValue<T>>(() => {
    const holder: SharedValue<T> = {
      value: initial,
      get: () => holder.value,
      set: (next) => {
        holder.value = next
      },
    }
    return holder
  })
  return shared
}

export const useAnimatedStyle = <T,>(factory: () => T): T => factory()

export const withTiming = <T,>(value: T): T => value

export const cancelAnimation = jest.fn()

export const useReducedMotion = (): boolean => false

export default { View }
