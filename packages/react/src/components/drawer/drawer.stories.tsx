import type { ComponentProps } from "react"

import { DrawerBody } from "./body/drawerBody.web"
import { DrawerClose } from "./close/drawerClose.web"
import { DrawerContent } from "./content/drawerContent.web"
import { Drawer } from "./drawer.web"
import { DrawerFooter } from "./footer/drawerFooter.web"
import { DrawerHeader } from "./header/drawerHeader.web"
import { DrawerTitle } from "./title/drawerTitle.web"
import { DrawerTrigger } from "./trigger/drawerTrigger.web"

type Args = ComponentProps<typeof Drawer>
const meta: { title: string; component: typeof Drawer; args: Args } = {
  title: "Components/Drawer/Drawer",
  component: Drawer,
  args: {
    children: (
      <>
        <DrawerTrigger>Open drawer</DrawerTrigger>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Title</DrawerTitle>
            <DrawerClose />
          </DrawerHeader>
          <DrawerBody>Drawer content</DrawerBody>
          <DrawerFooter>
            <DrawerClose>Close</DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </>
    ),
  },
}
export default meta
export const Default: { args?: Partial<Args> } = {}
export const SnapPoints: { args?: Partial<Args> } = {
  args: { snapPoints: [0.25, 0.5, 1], draggable: true },
}
