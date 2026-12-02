import { useState } from "react"

import { Pagination } from "./pagination.web"

const meta: { title: string; component: typeof Pagination } = {
  title: "Components/Pagination",
  component: Pagination,
}
export default meta

export const Basic: { render: () => React.JSX.Element } = {
  render: () => <Pagination pageCount={20} />,
}

export const FirstAndLastPage: { render: () => React.JSX.Element } = {
  render: () => (
    <Pagination pageCount={20} defaultPage={10} showFirst showLast />
  ),
}

export const CustomPreviousAndNext: { render: () => React.JSX.Element } = {
  render: () => (
    <Pagination
      pageCount={20}
      defaultPage={10}
      showFirst
      showLast
      previousContent="Previous"
      nextContent="Next"
    />
  ),
}

export const Controlled: { render: () => React.JSX.Element } = {
  render: () => {
    const Example = () => {
      const [page, setPage] = useState(10)
      return (
        <div style={{ display: "grid", gap: 16 }}>
          <Pagination pageCount={20} page={page} onPageChange={setPage} />
          <span>Page {page}</span>
        </div>
      )
    }
    return <Example />
  },
}

export const Links: { render: () => React.JSX.Element } = {
  render: () => (
    <Pagination
      pageCount={20}
      defaultPage={3}
      getHref={(page) => `?page=${page}`}
    />
  ),
}

export const FewPages: { render: () => React.JSX.Element } = {
  render: () => <Pagination pageCount={4} defaultPage={2} />,
}
