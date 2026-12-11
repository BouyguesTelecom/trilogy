import { Breadcrumb } from "./breadcrumb.web"
import { BreadcrumbItem } from "./item/breadcrumbItem.web"

const meta: {
  title: string
  component: typeof Breadcrumb
  subcomponents: { BreadcrumbItem: typeof BreadcrumbItem }
} = {
  title: "Components/Breadcrumb",
  component: Breadcrumb,
  subcomponents: { BreadcrumbItem },
}
export default meta

export const Basic: { render: () => React.JSX.Element } = {
  render: () => (
    <Breadcrumb>
      <BreadcrumbItem href="/">Home</BreadcrumbItem>
      <BreadcrumbItem href="/catalog">Catalog</BreadcrumbItem>
      <BreadcrumbItem href="/catalog/accessories">Accessories</BreadcrumbItem>
      <BreadcrumbItem active>Current page</BreadcrumbItem>
    </Breadcrumb>
  ),
}

const handleClick = (event: unknown) => console.log(event)
export const Action: { render: () => React.JSX.Element } = {
  render: () => (
    <Breadcrumb accessibilityLabel="Category navigation">
      <BreadcrumbItem onClick={handleClick}>Categories</BreadcrumbItem>
      <BreadcrumbItem active>Current page</BreadcrumbItem>
    </Breadcrumb>
  ),
}
