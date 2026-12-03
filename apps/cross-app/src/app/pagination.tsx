import { useState } from "react"
import { ClickEvent, Pagination, Text } from "@trilogy-ds/react"

import { ScrollView } from "../components"
import { Wrapper } from "../components/wrapper"

export default function PaginationScreen() {
  const [last, setLast] = useState("No change yet")
  const [page, setPage] = useState(10)
  return (
    <ScrollView>
      <Wrapper title="Pagination (uncontrolled)">
        <Pagination pageCount={20} />
      </Wrapper>

      <Wrapper title="Pagination (controlled)">
        <Pagination pageCount={20} page={page} onPageChange={setPage} />
        <Text>Page {page}</Text>
      </Wrapper>

      <Wrapper title="Pagination (first and last page)">
        <Pagination pageCount={20} defaultPage={10} showFirst showLast />
      </Wrapper>

      <Wrapper title="Pagination (last page only)">
        <Pagination pageCount={20} showLast />
      </Wrapper>

      <Wrapper title="Pagination (custom previous and next)">
        <Pagination
          pageCount={20}
          defaultPage={10}
          showFirst
          showLast
          previousContent="Previous"
          nextContent="Next"
        />
      </Wrapper>

      <Wrapper title="Pagination (few pages)">
        <Pagination pageCount={4} defaultPage={2} />
      </Wrapper>
      <Wrapper title="Pagination onPageChange receives the event">
        <Pagination
          pageCount={20}
          onPageChange={(page: number, event: ClickEvent) => {
            console.log(page, event)
            setLast(`page: ${page}, ${event ? "with event" : "without event"}`)
          }}
        />
        <Text>{last}</Text>
      </Wrapper>
    </ScrollView>
  )
}
