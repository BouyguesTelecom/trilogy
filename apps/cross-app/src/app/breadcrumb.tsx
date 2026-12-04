import { Breadcrumb, BreadcrumbItem } from "@trilogy-ds/react"

import { IconChevronForward, ScrollView } from "../components"
import { Wrapper } from "../components/wrapper"

const handleBreadcrumbClick = (event: unknown) =>
  console.log("Breadcrumb:", event)

export default function BreadcrumbScreen() {
  return (
    <ScrollView>
      <Wrapper title="Breadcrumb">
        <Breadcrumb
          accessibilityLabel="Fil d’Ariane"
          separator={<IconChevronForward />}
        >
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
      <Wrapper title="Action sans destination">
        <Breadcrumb accessibilityLabel="Navigation de catégorie">
          <BreadcrumbItem
            onClick={handleBreadcrumbClick}
            accessibilityLabel="Catégories"
          >
            Catalog
          </BreadcrumbItem>
          <BreadcrumbItem active>Page actuelle</BreadcrumbItem>
        </Breadcrumb>
      </Wrapper>
    </ScrollView>
  )
}
