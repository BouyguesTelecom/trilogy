import { Accordion } from "./accordion.web"
import { AccordionBody } from "./body/accordionBody.web"
import { AccordionHeader } from "./header/accordionHeader.web"
import { AccordionItem } from "./item/accordionItem.web"

const meta: {
  title: string
  component: typeof Accordion
  subcomponents: {
    AccordionItem: typeof AccordionItem
    AccordionHeader: typeof AccordionHeader
    AccordionBody: typeof AccordionBody
  }
} = {
  title: "Components/Accordion",
  component: Accordion,
  subcomponents: {
    AccordionItem,
    AccordionHeader,
    AccordionBody,
  },
}
export default meta

export const Composition: { render: () => React.JSX.Element } = {
  render: () => (
    <Accordion>
      <AccordionItem defaultOpen>
        <AccordionHeader>First section</AccordionHeader>
        <AccordionBody>First content.</AccordionBody>
      </AccordionItem>
      <AccordionItem>
        <AccordionHeader>Second section</AccordionHeader>
        <AccordionBody>Second content.</AccordionBody>
      </AccordionItem>
    </Accordion>
  ),
}

export const Disabled: { render: () => React.JSX.Element } = {
  render: () => (
    <Accordion>
      <AccordionItem disabled>
        <AccordionHeader>Disabled</AccordionHeader>
        <AccordionBody>Unavailable content.</AccordionBody>
      </AccordionItem>
    </Accordion>
  ),
}
