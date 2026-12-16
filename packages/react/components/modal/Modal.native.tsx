import { ComponentName } from '@/components/enumsComponentsName'
import { isAndroid } from '@/helpers/device.native'
import { Alignable } from '@/objects/facets/Alignable'
import { getColorStyle, TrilogyColor } from '@/objects/facets/Color'
import { useCallback, useEffect, useRef, useState, forwardRef } from 'react'
import {
  Dimensions,
  GestureResponderEvent,
  Modal as RNModal,
  NativeScrollEvent,
  NativeSyntheticEvent,
  type ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native'
import { memoStyles } from '@/helpers/memoStyles'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import Animated, { runOnJS, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'
import { Gesture, GestureDetector, GestureHandlerRootView } from 'react-native-gesture-handler'
import { Column, Columns } from '@/components/columns'
import { Icon, IconName, IconSize } from '@/components/icon'
import { Title } from '@/components/title'
import { ModalNativeRef, ModalProps } from '@/components/modal/ModalProps'
import { ModalContext } from '@/components/modal/context/ModalContext'
import { Theme } from '@/constants/theme'

const SCREEN_HEIGHT = Dimensions.get('screen').height
const DISMISS_THRESHOLD = 150
const ANIMATION_DURATION = 300

/**
 * Modal Component
 * Dialog displayed over the page (centered or side panel on Web, bottom sheet on Native), opened through `active`.
 * @param title {string} Modal title
 * @param children {ReactNode} Modal content
 * @param active {boolean} Opens or closes the modal. Default: false.
 * @param trigger {ReactNode} Element rendered before the modal. It does not open the modal by itself, control `active` from its handler. Web: receives a ref (focus is given back to it on close) and `aria-haspopup="dialog"`.
 * @param unClosable {boolean} Prevents the user from closing the modal (hides the close button, disables the backdrop, Escape key, back button and swipe down)
 * @param hideCloseButton {boolean} Hides the close button. Default: false.
 * @param onClose {(e?: OnClickEvent) => void} Called when the user closes the modal (close button, backdrop, Escape key on Web with `e` undefined, back button and swipe down on Native with an empty object as `e`)
 * @param onOpen {(e?: OnClickEvent) => void} Declared by `ModalProps` but not read by Modal: never called.
 * @param testId {string} Test id (`data-testid` on the dialog on Web, `testID` on the modal on Native)
 * @param id {string} Custom id attribute (dialog on Web, modal body on Native)
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param size {ModalSize} Modal size (SMALL|MEDIUM|LARGE values `small|medium|large`)
 * @param panel {boolean} Displays the modal as a side panel
 * @param className {string} Additional CSS classes
 * - ------------------------- NATIVE PROPERTIES -----------------------------
 * @param onModalHide {() => void} Called once the modal is fully hidden, after the closing animation
 * @param accessibilityLabel {string} Accessibility label of the modal body view
 */
const Modal = forwardRef<ModalNativeRef, ModalProps>(
  (
    {
      children,
      active = false,
      onClose,
      onModalHide,
      hideCloseButton = false,
      unClosable = false,
      trigger,
      title,
      testId,
      ...others
    },
    ref,
  ): JSX.Element => {
    const scrollViewRef = useRef<ScrollView>(null)
    const [visible, setVisible] = useState(active || false)
    const [isFooter, setIsFooter] = useState(false)

    const translateY = useSharedValue(SCREEN_HEIGHT)
    const backdropOpacity = useSharedValue(0)

    const onCloseRef = useRef(onClose)
    onCloseRef.current = onClose
    const onModalHideRef = useRef(onModalHide)
    onModalHideRef.current = onModalHide

    const handleOnScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      // Keep for ModalBody context compatibility
    }

    const handleDismiss = useCallback(() => {
      setVisible(false)
      if (onModalHideRef.current) onModalHideRef.current()
    }, [])

    const callOnClose = useCallback(() => {
      if (onCloseRef.current) onCloseRef.current({} as GestureResponderEvent)
    }, [])

    const animateOut = useCallback(
      (withOnClose: boolean) => {
        if (withOnClose) callOnClose()
        translateY.value = withTiming(SCREEN_HEIGHT, { duration: ANIMATION_DURATION }, (finished) => {
          if (finished) runOnJS(handleDismiss)()
        })
        backdropOpacity.value = withTiming(0, { duration: ANIMATION_DURATION })
      },
      [callOnClose, handleDismiss],
    )

    const handleClose = useCallback(() => {
      animateOut(true)
    }, [animateOut])

    const animateIn = useCallback(() => {
      translateY.value = withTiming(0, { duration: ANIMATION_DURATION })
      backdropOpacity.value = withTiming(0.5, { duration: ANIMATION_DURATION })
    }, [])

    useEffect(() => {
      if (active) {
        translateY.value = SCREEN_HEIGHT
        backdropOpacity.value = 0
        setVisible(true)
      } else if (visible) {
        animateOut(false)
      }
    }, [active])

    const panGesture = Gesture.Pan()
      .onUpdate((event) => {
        if (event.translationY > 0) {
          translateY.value = event.translationY
          backdropOpacity.value = 0.5 * Math.max(0, 1 - event.translationY / (SCREEN_HEIGHT * 0.5))
        }
      })
      .onEnd(() => {
        if (translateY.value > DISMISS_THRESHOLD) {
          runOnJS(handleClose)()
        } else {
          translateY.value = withTiming(0, { duration: 200 })
          backdropOpacity.value = withTiming(0.5, { duration: 200 })
        }
      })
      .enabled(!unClosable)

    const animatedStyle = useAnimatedStyle(() => ({
      transform: [{ translateY: Math.max(0, translateY.value) }],
    }))

    const backdropAnimatedStyle = useAnimatedStyle(() => ({
      backgroundColor: `rgba(0, 0, 0, ${Math.max(0, Math.min(1, backdropOpacity.value)).toFixed(3)})`,
    }))

    const { bottom: bottomInset } = useSafeAreaInsets()

    return (
      <ModalContext.Provider value={{ scrollViewRef, handleOnScroll, isFooter, setIsFooter }}>
        {trigger}
        <RNModal
          testID={testId}
          visible={visible}
          transparent
          animationType='none'
          onRequestClose={unClosable ? undefined : handleClose}
          onShow={animateIn}
          statusBarTranslucent
        >
          <GestureHandlerRootView style={styles.overlay}>
            <Animated.View style={[StyleSheet.absoluteFill, backdropAnimatedStyle]}>
              <TouchableOpacity
                style={StyleSheet.absoluteFill}
                activeOpacity={1}
                onPress={unClosable ? undefined : handleClose}
              />
            </Animated.View>
            <Animated.View
              ref={ref}
              style={[
                styles.body,
                { backgroundColor: getColorStyle(TrilogyColor.BACKGROUND) },
                animatedStyle,
                isAndroid ? { paddingBottom: bottomInset } : {},
              ]}
              {...others}
            >
              <GestureDetector gesture={panGesture}>
                <Animated.View style={{ paddingVertical: !title && (hideCloseButton || unClosable) ? 8 : 16 }}>
                  <Columns verticalAlign={Alignable.ALIGNED_CENTER}>
                    <Column>
                      <Title level={4}>{title}</Title>
                    </Column>
                    {!hideCloseButton && !unClosable && (
                      <Column narrow>
                        <TouchableOpacity onPress={handleClose}>
                          <Icon name={IconName.TIMES} size={IconSize.MEDIUM} color={TrilogyColor.MAIN} />
                        </TouchableOpacity>
                      </Column>
                    )}
                  </Columns>
                </Animated.View>
              </GestureDetector>
              {children}
            </Animated.View>
          </GestureHandlerRootView>
        </RNModal>
      </ModalContext.Provider>
    )
  },
)

Modal.displayName = ComponentName.Modal

export default Modal

const styles = memoStyles({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  body: {
    paddingHorizontal: 16,
    maxHeight: isAndroid ? Dimensions.get('screen').height / 1.15 : Dimensions.get('screen').height / 1.1,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    borderTopLeftRadius: Theme.radius.lg,
    borderTopRightRadius: Theme.radius.lg,
  },
})
