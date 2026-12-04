---
name: trilogy-accessibility
description: "Make Trilogy React Web and React Native components accessible and verify them against WCAG 2.2, the WAI-ARIA Authoring Practices Guide, the React Native accessibility API, Apple HIG and Android accessibility guidance. Apply to every public component or subcomponent created or modified, and to every prop that affects semantics, labels, focus, keyboard, state or motion. Visual accessibility (colors, contrast, sizes) is handled only in the React-to-Figma direction, with the existing Figma variables."
argument-hint: "Name of the Trilogy component to make accessible or review"
---

# Trilogy Accessibility

Accessibility is a requirement of every public component, not an optional extra. Apply this skill whenever a component or subcomponent is created or modified, when a prop affecting semantics, labels, focus, keyboard, states, live content or motion is added, and when reviewing an existing component. Never describe a component as "accessible" or "WCAG compliant" without the verification below; report what was verified and what still needs a manual test.

## Sources of truth

Base every decision on these references. When unsure, open the source and cite the success criterion or pattern in the report; do not rely on memory.

- **WCAG 2.2** (success criteria, level A and AA are the baseline): <https://www.w3.org/WAI/WCAG22/quickref/> and the Understanding pages, for example Target Size <https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html>.
- **WAI-ARIA Authoring Practices Guide (APG)**: patterns <https://www.w3.org/WAI/ARIA/apg/patterns/> (roles, states, keyboard interaction per widget), names and descriptions <https://www.w3.org/WAI/ARIA/apg/practices/names-and-descriptions/>, keyboard interface <https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/>. First rule: _no ARIA is better than bad ARIA_.
- **React Native accessibility API**: <https://reactnative.dev/docs/accessibility> (`accessible`, `accessibilityRole`/`role`, `accessibilityLabel`, `accessibilityState`, `accessibilityValue`, `accessibilityActions`, live regions, hiding, testing).
- **Apple Human Interface Guidelines, Accessibility**: <https://developer.apple.com/design/human-interface-guidelines/accessibility> (44x44 pt controls, Dynamic Type, contrast, Reduce Motion, alternatives to gestures).
- **Android accessibility principles**: <https://developer.android.com/guide/topics/ui/accessibility/principles> (labels, custom actions, grouping, decorative elements, cues other than color).
- **Base UI** (`@base-ui/react`, an accessibility-first headless Web library): reference implementation for the components it also provides, see Base UI reference below.

## Base UI reference

When the component being created or modified has a Base UI equivalent (table below), **read its Base UI page before deciding on semantics** and compare it with the Trilogy component. Pages are available as Markdown at `https://base-ui.com/react/components/<name>.md` (index: <https://base-ui.com/llms.txt>; general guidance: <https://base-ui.com/react/overview/accessibility.md>). Fetch the page; do not rely on memory of it.

From the Base UI page, compare and report:

- **Anatomy and parts**: which parts it has (trigger, panel, indicator, label, ...) and the roles, `aria-*` attributes and `data-*` states each part renders.
- **Keyboard interaction and focus management**: keys handled, roving focus versus `aria-activedescendant`, focus in and return, Escape, looping, how disabled items are treated (focusable or not).
- **Naming and labelling**: how the accessible name and description are provided (label parts, `aria-label`, `aria-labelledby`, `aria-describedby`), including the documented accessibility notes of the page.
- **Controlled and uncontrolled behavior** that affects accessibility (open, value, disabled, read-only).

Rules for using it:

- Base UI is a **reference, not a dependency**: never import `@base-ui/react` and never copy its code. Reimplement the behavior in the Trilogy component with the existing architecture, props and naming.
- It is **Web only**. For Native, apply the same intent through the React Native mapping below; there is no Base UI equivalent.
- **WCAG and the APG prevail.** When Base UI and the APG differ, follow the APG, and cite the difference in the report. When Base UI does something better than the Trilogy component (a missing role, state, key, or focus rule), align the Trilogy component, unless it would remove or rename an existing public prop (then ask).
- Do not copy Base UI's visual design or its styling API (`render`, `data-*` styling hooks); Trilogy styles come from the Figma variables.
- If the component has no Base UI equivalent, say so in the report and rely on the APG pattern. Base UI documentation links in the report name the page consulted.

| Trilogy component                       | Base UI page                                                                                                                                                                                                             |
| --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Accordion                               | `accordion`                                                                                                                                                                                                              |
| Button                                  | `button`                                                                                                                                                                                                                 |
| Dropdown (menu)                         | `menu` (and `context-menu` for pointer-opened menus)                                                                                                                                                                     |
| Popover                                 | `popover`                                                                                                                                                                                                                |
| Tooltip                                 | `tooltip` (and `preview-card` for link previews)                                                                                                                                                                         |
| Slider                                  | `slider`                                                                                                                                                                                                                 |
| ProgressBar, ProgressCircle             | `progress` (and `meter` for a value that is not a task)                                                                                                                                                                  |
| Switch                                  | `switch`                                                                                                                                                                                                                 |
| SegmentedControl                        | `radio-group` (exclusive options), `toggle-group`                                                                                                                                                                        |
| Tabs, TabList, Tab, TabPanels, TabPanel | `tabs`                                                                                                                                                                                                                   |
| Title, Text, separators                 | `separator` for separators                                                                                                                                                                                               |
| Future form controls and containers     | `input`, `field`, `fieldset`, `checkbox`, `radio-group`, `switch`, `select`, `combobox`, `number-field`, `tabs`, `dialog`, `alert-dialog`, `toast`, `toolbar`, `navigation-menu`, `avatar`, `collapsible`, `scroll-area` |

The list evolves: check the index <https://base-ui.com/llms.txt> for any component not listed here before concluding that Base UI has no equivalent. Pagination, Breadcrumb, Alert, Badge, Sticker, Card, Countdown, Fab, Link and Price have none, at the time of writing.

## Workflow

1. **Classify the component.** Find its closest APG pattern (see the table below) or native HTML element, and check whether Base UI has an equivalent (see Base UI reference) and read it. Reuse the pattern's roles, states, properties and keyboard interaction instead of inventing them.
2. **Choose semantics.** Prefer the native element (`button`, `a`, `nav`, `ul`, `label`, `input`) over ARIA on a `div`. Add ARIA only where HTML has no equivalent. Never put a role on an element that does not support it.
3. **Give every interactive element an accessible name** (rules below) and expose every state and value that can change (`aria-expanded`, `aria-current`, `aria-disabled`, `aria-valuenow`, ...).
4. **Make it operable from the keyboard** (Web) and with assistive actions (Native).
5. **Check the visual requirements** only when the work is React to Figma (see Visual requirements): contrast, visible focus, target size, no color-only meaning, reduced motion, text resizing.
6. **Announce dynamic changes** when content appears or changes without moving focus.
7. **Write tests, docs and examples** (see Verification), then **report**.

## Accessible names and descriptions

- Every focusable or interactive element, dialog, slider, menu and landmark that can be duplicated needs an accessible name. An icon-only control needs `aria-label` / `accessibilityLabel` that conveys its purpose ("Close", not "X").
- **Prefer visible text** as the source of the name; avoid names that exist only in hidden markup. Prefer native naming (`label`, `legend`, `alt`, `caption`) over `aria-label`; use `aria-labelledby` to reference a visible label.
- Do not use `aria-label` on a role named from its content (button, link, menuitem, tab, ...) unless replacing the content is intended: it hides the content from assistive technologies.
- Do not rely on `title` or `placeholder` as names. Do not include the role in the name ("Close", not "Close button"). Keep names short, start with the distinguishing words, and make names unique among elements of the same role (for example "Edit John Doe").
- WCAG 2.5.3 Label in Name: the accessible name must contain the visible text.
- Provide descriptions (`aria-describedby`, `accessibilityHint`) for supporting information, not for the name.
- **Never hardcode a user-facing string** (for example "Previous page", "Page 3", "required"). Expose it as a prop with an English default so it can be translated, as `Pagination` does with `previousLabel`, `nextLabel` and `pageLabel`. Decorative content (separators, chevrons, ellipses) is hidden from assistive technologies.

## Keyboard and focus (Web)

- Everything operable by pointer is operable by keyboard (WCAG 2.1.1) and focus is never trapped (2.1.2). Follow the keyboard interaction of the APG pattern; arrow keys move inside a composite widget, Tab and Shift+Tab move between widgets.
- Use a **roving `tabindex`** (one `tabindex="0"`, others `-1`) or `aria-activedescendant` for composite widgets (menus, tabs, listboxes, grids).
- Focus order follows reading order (2.4.3). Do not set initial focus on page load. Never use positive `tabindex`.
- **Focus must stay visible** (2.4.7) with a focus ring that has 3:1 contrast, and must not be hidden by sticky or overlaid content (2.4.11). Never remove `outline` without a replacement. Use `:focus-visible`.
- **Overlays** (menus, popovers, dialogs, tooltips): move focus in when the content is not next to its trigger in the DOM (for example content rendered in a portal), close with Escape, return focus to the trigger on close, and never leave focus on a removed element. Modal dialogs trap focus and mark the rest inert; non-modal ones must not.
- **Disabled controls:** use `disabled` when users can infer the control from its neighbours; use `aria-disabled="true"` and keep it focusable when its presence must stay discoverable (menu items, tabs, toolbar buttons), per the APG.
- Content shown on hover or focus (tooltips) must be dismissible with Escape, hoverable, and persistent until dismissed (1.4.13), and must be reachable by keyboard focus, not only hover.
- Shortcuts must not conflict with browser, OS or assistive-technology keys, and single-character shortcuts need a way to turn them off (2.1.4).

## States, live content and status messages

- Expose state with ARIA, and style it from the ARIA attribute (`[aria-expanded="true"]`, `[aria-current="page"]`, `[aria-disabled="true"]`) so the visual and programmatic states cannot diverge.
- Dynamic messages that appear without focus (alerts, validation, toasts, loading results) must use `role="alert"` (urgent), `role="status"` or `aria-live="polite"` (WCAG 4.1.3). Use `aria-busy` while loading. Do not announce frequently changing values such as a ticking timer every second; expose a `role="timer"` without a live region, or throttle announcements.
- Errors identify the field and describe the problem in text (3.3.1) and are not conveyed by color alone (1.4.1).

## Visual requirements

Colors, sizes, spacing and typography are Figma variables defined upstream by the design teams. Therefore:

- **Visual accessibility is handled only in the React-to-Figma direction**, never in Figma-to-React or code-only work (Code Control). In those directions, do not change, add or adjust any color, size, spacing or style for accessibility reasons; at most report a suspected visual issue to the user.
- **In React to Figma, keep the existing Figma variables** and never change their values, aliases or modes. When a color or size requirement cannot be met with an existing variable, **ask the user before creating a new variable**, and never use a hardcoded value (hex, rgb, px, pt) in place of a variable.
- Structural and behavioral requirements (semantics, names, keyboard, focus management, states, live regions, motion preferences) are not visual and always apply.

When applying the visual requirements in React to Figma:

- **Contrast:** text 4.5:1 (3:1 for large text, 18 pt or 14 pt bold) (1.4.3); UI components, focus indicators and state indicators 3:1 against adjacent colors (1.4.11). Check light and dark modes and the disabled, hover and pressed states of every semantic token pair.
- **Not color alone** (1.4.1): add text, an icon or a shape (Apple HIG and Android guidance say the same).
- **Target size:** pointer targets at least 24x24 CSS px or sufficiently spaced (2.5.8, AA); aim for 44x44 CSS px for important or touch controls (2.5.5). Apple HIG recommends 44x44 pt on iOS. A slider counts as one target. When the visual control is smaller, report it and use only existing size variables; do not change the design without approval.
- **Text resizing and reflow:** use relative units, never fixed heights on text containers; content works at 200% text size (1.4.4) and without two-dimensional scrolling at narrow widths (1.4.10). On Native, keep font scaling enabled (do not set `allowFontScaling={false}`) and make layouts grow.
- **Motion:** honor `prefers-reduced-motion` on Web and the Reduce Motion setting on Native (`AccessibilityInfo.isReduceMotionEnabled`, or `useReducedMotion` in Reanimated). Replace large movements with fades or no animation, and never flash more than three times a second (2.3.1). Autoplaying or auto-updating content can be paused (2.2.2).
- **Gestures:** every drag or swipe has a single-pointer alternative (2.5.7) and a keyboard or assistive action; complex multi-finger gestures are avoided (2.5.1). Pointer actions can be cancelled (2.5.2): trigger on release, not on press.

## React Native mapping

- Use `accessibilityRole` (or `role`) for the control's purpose: `button`, `link` (external URL only, `button` for in-app navigation), `adjustable` / `slider`, `tab`, `tablist`, `menu`, `menuitem`, `header`, `alert`, `timer`, `progressbar`, `switch`, `checkbox`, `radio`, `list`.
- State: `accessibilityState={{ disabled, selected, checked, busy, expanded }}`. Range values: `accessibilityValue={{ min, max, now, text }}` (`text` overrides the numbers).
- Actions: standard `increment`, `decrement`, `activate`, `escape`, `longpress`, `expand`, `collapse`, or custom ones via `accessibilityActions` and `onAccessibilityAction`. Every gesture-only interaction (drag, swipe, long press) needs an action, mirroring Android custom actions and VoiceOver adjustable behavior. A long-press-only feature (such as a Native tooltip) must be reachable through an action or an alternative.
- Announce dynamic content with `accessibilityLiveRegion` (Android) and `role="alert"` (both); on iOS use `AccessibilityInfo.announceForAccessibility`.
- Hide decorative children with `accessibilityElementsHidden` (iOS) and `importantForAccessibility="no-hide-descendants"` (Android). Group related content in one parent so it is read as one element; do not nest `accessible` elements. Set `accessibilityViewIsModal` / `aria-modal` on modal content.
- Label with `accessibilityLabel`; use `accessibilityHint` only for the result of an action that the label does not make clear. Set `accessibilityLanguage` for text in another language.
- Touch targets: see Visual requirements (React to Figma only, existing size variables).

## Trilogy component to pattern

| Component       | Pattern or element                          | Minimum to verify                                                                                                                                                                             |
| --------------- | ------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Button          | `button`                                    | name, `disabled`/`aria-disabled`, `aria-busy` when loading, visible focus                                                                                                                     |
| Accordion       | Accordion                                   | header is a button in a heading, `aria-expanded`, `aria-controls`, Enter/Space                                                                                                                |
| Alert           | Alert                                       | `role="alert"` (urgent) or `status`, same on Web and Native, not color-only                                                                                                                   |
| Breadcrumb      | Breadcrumb                                  | `nav` with name, list, `aria-current="page"`, hidden separators                                                                                                                               |
| Dropdown        | Menu Button                                 | `aria-haspopup`, `aria-expanded`, `aria-controls`, arrows/Home/End, Escape, Tab, focus return                                                                                                 |
| Popover         | Disclosure or non-modal Dialog              | name, focus in and back, Escape, no trap                                                                                                                                                      |
| Tooltip         | Tooltip                                     | `role="tooltip"`, `aria-describedby`, shown on focus, Escape, hoverable; Native alternative to long press                                                                                     |
| Pagination      | `nav` with links or buttons                 | named `nav`, `aria-current="page"`, names of prev/next/page, disabled state                                                                                                                   |
| Slider          | Slider / Slider (Multi-Thumb)               | `role="slider"` per thumb, name, `aria-valuemin/max/now/text`, arrows/Page/Home/End, adjustable on Native                                                                                     |
| Countdown       | Timer                                       | `role="timer"` with a name, no per-second announcement                                                                                                                                        |
| Field, FieldSet | Field (label, description, error), Fieldset | `label for` the control; `fieldset` with a `legend` (group named on Native); `FieldError` is `role="alert"`; description and error text, not color alone                                      |
| Switch          | Switch                                      | native checkbox with `role="switch"` named by its `label for` (the `label` prop), Space toggles, `disabled`; `role="switch"` with `checked`/`disabled` state on Native; track hidden from AT  |
| Tabs            | Tabs (manual activation)                    | `tablist` named, `tab` with `aria-selected`/`aria-controls`, `tabpanel` with `aria-labelledby`, roving tabindex, arrows/Home/End move focus, Enter/Space select; scroll arrows hidden from AT |
| Card            | `article` or interactive container          | one interactive target, name, no nested interactive elements                                                                                                                                  |
| Badge, Sticker  | static text                                 | meaning not only in color, readable contrast                                                                                                                                                  |
| Title, Text     | heading, paragraph                          | real heading level, no skipped levels, language                                                                                                                                               |

## Verification

1. **Unit tests** (see Trilogy Component Tests): assert roles and accessible names (`getByRole(..., { name })`, `toHaveAccessibleName`), ARIA states, keyboard behavior (keys, focus movement, focus return, Escape), disabled behavior, hidden decorative nodes, live regions, and on Native `accessibilityRole`, `accessibilityState`, `accessibilityValue`, `accessibilityActions`. Cover Web and Native.
2. **Static checks:** keep ESLint accessibility rules green; when the team approves adding a dependency, add an automated axe check (for example `vitest-axe`) to the Web tests.
3. **Manual checks**, listed in the report when not performed: keyboard-only walkthrough, a screen reader on each platform (VoiceOver needs a device or Xcode Accessibility Inspector, TalkBack needs an emulator with Google Play), 200% text size, Reduce Motion, high contrast and dark mode, and a contrast measurement of every token pair.
4. **Docs:** the component's `docs.md` API Reference states its role, keyboard interaction, accessible-name props and Native behavior, in one short paragraph. The Explorer example (`apps/cross-app`) includes an accessible naming example.
5. **Report** in the user's language: what was changed, the success criteria or pattern each change satisfies, the Base UI page consulted (or that none exists) and any difference from it, the tests added, and the remaining manual checks or known gaps. Do not hide a gap: list it.

## Do not

- Do not remove, rename or weaken existing accessibility props or behavior. If a change would reduce accessibility, stop and ask.
- Do not change, create or hardcode colors, sizes or other Figma variables for accessibility outside an approved React-to-Figma task.
- Do not use `div`/`span` with `onClick` for controls, `tabindex` hacks, `aria-hidden` on focusable elements, `title` as a name, or `role="presentation"` on interactive elements.
- Do not add ARIA that duplicates native semantics (`role="button"` on `<button>`).
- Do not convey information by color, position, shape or sound alone (1.3.3, 1.4.1).
