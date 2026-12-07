import { useState } from "react"
import {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
  Text,
} from "@trilogy-ds/react"

import { ScrollView } from "../components"
import { Wrapper } from "../components/wrapper"

export default function DrawerScreen() {
  const [open, setOpen] = useState(false)
  const [closed, setClosed] = useState(0)
  return (
    <ScrollView>
      <Wrapper title="Backdrop locked and onClose">
        <Text>Close requests: {closed}</Text>
        <Drawer unClosable onClose={() => setClosed((count) => count + 1)}>
          <DrawerTrigger>Open protected drawer</DrawerTrigger>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>Protected drawer</DrawerTitle>
              <DrawerClose />
            </DrawerHeader>
            <DrawerBody>
              <Text>Use the close action to dismiss.</Text>
            </DrawerBody>
          </DrawerContent>
        </Drawer>
      </Wrapper>
      <Wrapper title="Draggable without snap points">
        <Drawer draggable>
          <DrawerTrigger>Open draggable drawer</DrawerTrigger>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>Draggable drawer</DrawerTitle>
              <DrawerClose />
            </DrawerHeader>
            <DrawerBody>
              <Text>Drag to close.</Text>
            </DrawerBody>
          </DrawerContent>
        </Drawer>
      </Wrapper>
      {(["top", "right", "bottom", "left"] as const).map((side) => (
        <Wrapper key={side} title={`Drawer ${side}`}>
          <Drawer
            side={side}
            open={side === "bottom" ? open : undefined}
            onChange={side === "bottom" ? setOpen : undefined}
            draggable
            snapPoints={[0.25, 0.5, 1]}
          >
            <DrawerTrigger>Open</DrawerTrigger>
            <DrawerContent>
              <DrawerHeader>
                <DrawerTitle>Hello</DrawerTitle>
                <DrawerClose />
              </DrawerHeader>
              <DrawerBody>
                <Text>Drawer content</Text>
                <Text>
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Nulla
                  ipsum consequuntur harum nam quia sunt incidunt soluta nisi
                  repellat quod ipsa itaque officiis illo, obcaecati omnis
                  pariatur optio. Aperiam, vitae. Lorem ipsum dolor sit amet
                  consectetur adipisicing elit. Nulla ipsum consequuntur harum
                  nam quia sunt incidunt soluta nisi repellat quod ipsa itaque
                  officiis illo, obcaecati omnis pariatur optio. Aperiam, vitae.
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Nulla
                  ipsum consequuntur harum nam quia sunt incidunt soluta nisi
                  repellat quod ipsa itaque officiis illo, obcaecati omnis
                  pariatur optio. Aperiam, vitae. Lorem ipsum dolor sit amet
                  consectetur adipisicing elit. Nulla ipsum consequuntur harum
                  nam quia sunt incidunt soluta nisi repellat quod ipsa itaque
                  officiis illo, obcaecati omnis pariatur optio. Aperiam, vitae.
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Nulla
                  ipsum consequuntur harum nam quia sunt incidunt soluta nisi
                  repellat quod ipsa itaque officiis illo, obcaecati omnis
                  pariatur optio. Aperiam, vitae. Lorem ipsum dolor sit amet
                  consectetur adipisicing elit. Nulla ipsum consequuntur harum
                  nam quia sunt incidunt soluta nisi repellat quod ipsa itaque
                  officiis illo, obcaecati omnis pariatur optio. Aperiam, vitae.
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Nulla
                  ipsum consequuntur harum nam quia sunt incidunt soluta nisi
                  repellat quod ipsa itaque officiis illo, obcaecati omnis
                  pariatur optio. Aperiam, vitae. Lorem ipsum dolor sit amet
                  consectetur adipisicing elit. Nulla ipsum consequuntur harum
                  nam quia sunt incidunt soluta nisi repellat quod ipsa itaque
                  officiis illo, obcaecati omnis pariatur optio. Aperiam, vitae.
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Nulla
                  ipsum consequuntur harum nam quia sunt incidunt soluta nisi
                  repellat quod ipsa itaque officiis illo, obcaecati omnis
                  pariatur optio. Aperiam, vitae. Lorem ipsum dolor sit amet
                  consectetur adipisicing elit. Nulla ipsum consequuntur harum
                  nam quia sunt incidunt soluta nisi repellat quod ipsa itaque
                  officiis illo, obcaecati omnis pariatur optio. Aperiam, vitae.
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Nulla
                  ipsum consequuntur harum nam quia sunt incidunt soluta nisi
                  repellat quod ipsa itaque officiis illo, obcaecati omnis
                  pariatur optio. Aperiam, vitae. Lorem ipsum dolor sit amet
                  consectetur adipisicing elit. Nulla ipsum consequuntur harum
                  nam quia sunt incidunt soluta nisi repellat quod ipsa itaque
                  officiis illo, obcaecati omnis pariatur optio. Aperiam, vitae.
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Nulla
                  ipsum consequuntur harum nam quia sunt incidunt soluta nisi
                  repellat quod ipsa itaque officiis illo, obcaecati omnis
                  pariatur optio. Aperiam, vitae. Lorem ipsum dolor sit amet
                  consectetur adipisicing elit. Nulla ipsum consequuntur harum
                  nam quia sunt incidunt soluta nisi repellat quod ipsa itaque
                  officiis illo, obcaecati omnis pariatur optio. Aperiam, vitae.
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Nulla
                  ipsum consequuntur harum nam quia sunt incidunt soluta nisi
                  repellat quod ipsa itaque officiis illo, obcaecati omnis
                  pariatur optio. Aperiam, vitae. Lorem ipsum dolor sit amet
                  consectetur adipisicing elit. Nulla ipsum consequuntur harum
                  nam quia sunt incidunt soluta nisi repellat quod ipsa itaque
                  officiis illo, obcaecati omnis pariatur optio. Aperiam, vitae.
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Nulla
                  ipsum consequuntur harum nam quia sunt incidunt soluta nisi
                  repellat quod ipsa itaque officiis illo, obcaecati omnis
                  pariatur optio. Aperiam, vitae. Lorem ipsum dolor sit amet
                  consectetur adipisicing elit. Nulla ipsum consequuntur harum
                  nam quia sunt incidunt soluta nisi repellat quod ipsa itaque
                  officiis illo, obcaecati omnis pariatur optio. Aperiam, vitae.
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Nulla
                  ipsum consequuntur harum nam quia sunt incidunt soluta nisi
                  repellat quod ipsa itaque officiis illo, obcaecati omnis
                  pariatur optio. Aperiam, vitae.
                </Text>
              </DrawerBody>
              <DrawerFooter>
                <DrawerClose>Close</DrawerClose>
              </DrawerFooter>
            </DrawerContent>
          </Drawer>
        </Wrapper>
      ))}
    </ScrollView>
  )
}
