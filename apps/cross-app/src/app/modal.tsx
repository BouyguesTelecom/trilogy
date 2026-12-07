import { useState } from "react"
import {
  Modal,
  ModalBody,
  ModalClose,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalTitle,
  ModalTitleMarkup,
  ModalTrigger,
  Text,
} from "@trilogy-ds/react"

import { ScrollView } from "../components"
import { Wrapper } from "../components/wrapper"

export default function ModalScreen() {
  const [open, setOpen] = useState(false)
  const [closeRequests, setCloseRequests] = useState(0)
  return (
    <ScrollView>
      <Wrapper title="Modal">
        <Modal open={open} onChange={setOpen}>
          <ModalTrigger>Open modal</ModalTrigger>
          <ModalContent>
            <ModalHeader>
              <ModalTitle>Hello</ModalTitle>
              <ModalClose />
            </ModalHeader>
            <ModalBody>
              <Text>Modal content</Text>
            </ModalBody>
            <ModalFooter>
              <ModalClose>Fermer</ModalClose>
            </ModalFooter>
          </ModalContent>
        </Modal>
      </Wrapper>
      <Wrapper title="Backdrop locked and onClose">
        <Text>Close requests: {closeRequests}</Text>
        <Modal
          unClosable
          onClose={() => setCloseRequests((count) => count + 1)}
        >
          <ModalTrigger>Open protected modal</ModalTrigger>
          <ModalContent>
            <ModalHeader>
              <ModalTitle>Backdrop locked</ModalTitle>
              <ModalClose />
            </ModalHeader>
            <ModalBody>
              <Text>
                Use the close action; pressing the backdrop has no effect.
              </Text>
            </ModalBody>
          </ModalContent>
        </Modal>
      </Wrapper>
      {Object.values(ModalTitleMarkup).map((markup) => (
        <Wrapper key={markup} title={`ModalTitle markup ${markup}`}>
          <Modal>
            <ModalTrigger>{`Open ${markup}`}</ModalTrigger>
            <ModalContent>
              <ModalHeader>
                <ModalTitle markup={markup}>Hello</ModalTitle>
                <ModalClose />
              </ModalHeader>
              <ModalBody>Modal content</ModalBody>
            </ModalContent>
          </Modal>
        </Wrapper>
      ))}
    </ScrollView>
  )
}
