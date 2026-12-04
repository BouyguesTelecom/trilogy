import { IconChevronDown } from "@/components"
import {
  Accordion,
  AccordionBody,
  AccordionHeader,
  AccordionItem,
  ClickEvent,
} from "@trilogy-ds/react"

import { Wrapper } from "../components/wrapper"

const handleClick = (event: ClickEvent) => {
  console.log("Accordion clicked:", event)
}

export default function AccordionScreen() {
  return (
    <>
      <Wrapper title="Accordion">
        <Accordion>
          <AccordionItem onClick={handleClick}>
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
