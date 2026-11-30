import { Breadcrumb, BreadcrumbItem } from "@trilogy-ds/react"

import { IconChevronForward, ScrollView } from "../components"
import { Wrapper } from "../components/wrapper"

export default function BreadcrumbScreen() {
  return (
    <ScrollView>
      <Wrapper title="Breadcrumb">
        <Breadcrumb separator={<IconChevronForward />}>
          <BreadcrumbItem href="https://example.com">Home</BreadcrumbItem>
          <BreadcrumbItem href="https://example.com/catalog">
            Catalog
          </BreadcrumbItem>
          <BreadcrumbItem href="https://example.com/accessories">
            Accessories
          </BreadcrumbItem>
          <BreadcrumbItem active>Current page</BreadcrumbItem>
        </Breadcrumb>
      </Wrapper>
    </ScrollView>
  )
}
