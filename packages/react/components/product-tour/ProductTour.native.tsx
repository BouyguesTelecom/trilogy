import { forwardRef } from "react"
import { ProductTourNativeRef, ProductTourProps } from "@/components/product-tour/ProductTourProps"
import { ComponentName } from "@/components/enumsComponentsName"
import { View } from "react-native"

/**
 * Product Tour Component
 * Callout bubble that guides users through a feature, with an optional arrow, avatar and close icon.
 * @param children {ReactNode} Content of the tour step
 * - -------------------------- WEB PROPERTIES -------------------------------
 * @param active {boolean} Displays the component. Default: false.
 * @param arrowDirection {ArrowDirection | ArrowDirectionValues} Side of the arrow (UP|BOTTOM|LEFT|RIGHT), no arrow when not set
 * @param arrowAlign {ArrowAlign | ArrowAlignValues} Position of the arrow along its side (ONE_FIFTH|ONE_QUARTER|ONE_THRID|TWO_FIFTHS|THREE_FIFTHS|TWO_THIRDS|THREE_QUARTERS|FOUR_FIFTHS)
 * @param closeable {boolean} Displays a close icon that hides the component on click
 * @param avatarSrc {string} Source of the avatar image, no avatar when not set
 * @param avatarDirection {AvatarDirection | AvatarDirectionValues} Side of the avatar (LEFT|RIGHT)
 * @param id {string} Custom id attribute
 * @param className {string} Additional CSS classes
 */
const ProductTour = forwardRef<ProductTourNativeRef, ProductTourProps>(({ children }, ref): JSX.Element => {
  return <View ref={ref}>{children}</View>
})

ProductTour.displayName = ComponentName.ProductTour

export default ProductTour
