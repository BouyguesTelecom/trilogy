---
slug: pagination
name: Pagination
family: Navigation
familyOrder: 5
order: 3
description: Lets users move between the pages of a long list.
---

## Examples

### Basic

Give the total number of pages. The component keeps the current page itself and shows a window of pages with an ellipsis where pages are hidden.

```tsx
<Pagination pageCount={20} />
```

### First and last page

By default only a window of pages is shown. Use `showFirst` and `showLast` to keep the first and the last page visible; a gap of a single page shows that page instead of an ellipsis.

```tsx
<Pagination pageCount={20} defaultPage={10} showFirst showLast />
```

### Previous and next content

The previous and next controls show `<` and `>`. Replace them with a text, an icon or both with `previousContent` and `nextContent`. Keep `previousLabel` and `nextLabel` descriptive for assistive technologies.

```tsx
<Pagination
  pageCount={20}
  defaultPage={10}
  showFirst
  showLast
  previousContent="Previous"
  nextContent="Next"
/>
```

### Links

On Web, `getHref` renders each page as a link so that pages are shareable and crawlable. `onPageChange` is still called on click.

```tsx
<Pagination pageCount={20} getHref={(page) => `/items?page=${page}`} />
```

### Labels

Translate the accessible names with `label`, `previousLabel`, `nextLabel` and `pageLabel`.

```tsx
<Pagination
  pageCount={20}
  label="Résultats"
  previousLabel="Précédent"
  nextLabel="Suivant"
  pageLabel={(page) => `Page ${page}`}
/>
```

## API Reference

Up to 5 pages are all shown. Beyond, the first or last 4 pages are shown near the edges and the 3 pages around the current one elsewhere. The previous control is disabled on the first page and the next control on the last. Pass `page` and `onPageChange` to control the current page, for example to fetch data. The current page is exposed with `aria-current="page"` on Web and as selected on Native.

| Prop                                 | Type                                        | Default         | Support      | Description                                                                        |
| ------------------------------------ | ------------------------------------------- | --------------- | ------------ | ---------------------------------------------------------------------------------- |
| `pageCount`                          | `number`                                    | —               | Web · Mobile | Total number of pages; nothing is rendered below 1.                                |
| `page`                               | `number`                                    | —               | Web · Mobile | Controlled current page (1-based).                                                 |
| `defaultPage`                        | `number`                                    | `1`             | Web · Mobile | Initial page when uncontrolled.                                                    |
| `onPageChange`                       | `(page: number, event: ClickEvent) => void` | —               | Web · Mobile | Reports a requested page change with the next page, then the click or press event. |
| `showFirst`                          | `boolean`                                   | `false`         | Web · Mobile | Keeps the first page visible.                                                      |
| `showLast`                           | `boolean`                                   | `false`         | Web · Mobile | Keeps the last page visible.                                                       |
| `previousContent`                    | `ReactNode`                                 | `<`             | Web · Mobile | Content of the previous control.                                                   |
| `nextContent`                        | `ReactNode`                                 | `>`             | Web · Mobile | Content of the next control.                                                       |
| `getHref`                            | `(page: number) => string`                  | —               | Web          | Renders links instead of buttons.                                                  |
| `label`                              | `string`                                    | `Pagination`    | Web · Mobile | Accessible name of the navigation.                                                 |
| `previousLabel`                      | `string`                                    | `Previous page` | Web · Mobile | Accessible name of the previous control.                                           |
| `nextLabel`                          | `string`                                    | `Next page`     | Web · Mobile | Accessible name of the next control.                                               |
| `pageLabel`                          | `(page: number) => string`                  | `Page <number>` | Web · Mobile | Accessible name of a page.                                                         |
| `id`, `testId`, `className`, `style` | `CommonProps`                               | —               | Web · Mobile | Identifiers and style overrides; `className` applies on Web.                       |
