import type { ComponentProps } from "react"

import { ModalBody } from "./body/modalBody.web"
import { ModalClose } from "./close/modalClose.web"
import { ModalContent } from "./content/modalContent.web"
import { ModalFooter } from "./footer/modalFooter.web"
import { ModalHeader } from "./header/modalHeader.web"
import { Modal } from "./modal.web"
import { ModalTitle } from "./title/modalTitle.web"
import { ModalTrigger } from "./trigger/modalTrigger.web"

type ModalArgs = ComponentProps<typeof Modal>

const meta: {
  title: string
  component: typeof Modal
  args: ModalArgs
} = {
  title: "Components/Modal/Modal",
  component: Modal,
  args: {
    children: (
      <>
        <ModalTrigger>Open modal</ModalTrigger>
        <ModalContent>
          <ModalHeader>
            <ModalTitle>Confirmation</ModalTitle>
            <ModalClose />
          </ModalHeader>
          <ModalBody>Modal content</ModalBody>
          <ModalFooter>
            <ModalClose>Close</ModalClose>
          </ModalFooter>
        </ModalContent>
      </>
    ),
  },
}

export default meta

export const Default: { args?: Partial<ModalArgs> } = {}
export const BackdropLocked: { args?: Partial<ModalArgs> } = {
  args: {
    unClosable: true,
    onClose: (event) => console.log("Close requested", event),
  },
}
