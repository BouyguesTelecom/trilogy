import { IconChevronDown } from "@/components"
import {
  Accordion,
  AccordionBody,
  AccordionHeader,
  AccordionItem,
  InteractionEvent,
} from "@trilogy-ds/react"

import { Wrapper } from "../components/wrapper"

export default function AccordionScreen() {
  return (
    <>
      <Wrapper title="Accordion">
        <Accordion>
          <AccordionItem
            onOpenChange={(open: boolean, event?: InteractionEvent) => {
              console.log("Accordion open state changed:", open, event)
            }}
          >
            <AccordionHeader expandIcon={<IconChevronDown />}>
              Details
            </AccordionHeader>
            <AccordionBody>More information about this item.</AccordionBody>
          </AccordionItem>
          <AccordionItem disabled>
            <AccordionHeader expandIcon={<IconChevronDown />}>
              Details
            </AccordionHeader>
          </AccordionItem>
        </Accordion>
      </Wrapper>
    </>
  )
}
