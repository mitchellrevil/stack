# Building a Stack page

Start with what someone needs to do. Name the page after the thing they came for and make the next action easy to find. Use the same warm neutral surfaces, compact type and navigation across features.

## Pick the closest working example

| People need to          | Start here                                                                                             | Layout                                                                           |
| ----------------------- | ------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------- |
| Understand activity     | [Request activity](../frontend/src/features/chart-demo/ChartDemoPage.tsx) at `/`                       | A period selector, a row of totals and a chart with a labelled legend.           |
| Find or compare records | [Monthly activity](../frontend/src/features/chart-demo/components/ActivityTable.tsx) at `/data`        | A single list panel with a toolbar, table and result count.                      |
| Enter or edit details   | [Example form](../frontend/src/features/chart-demo/components/ComponentExamples.tsx) at `/components`  | A labelled form with a clear submit action, reset and status feedback.           |
| Review one record       | Combine the page header and status badge from [Page.tsx](../frontend/src/components/patterns/Page.tsx) | Back link, name, status, then a short definition list or sections with headings. |

![Request activity with a period selector, totals and charts](images/charts.png)

Compare the [table](images/data.png), [form and badges](images/components.png) and [mobile layout](images/mobile.png) before building a similar page.

## Compose the page

1. Read the nearest feature, [AppShell](../frontend/src/app/AppShell.tsx), [shared patterns](../frontend/src/components/patterns) and [theme](../frontend/src/styles.css). Check the [component inventory](ui-components.md) before adding a control.
2. Keep the page, queries and feature components in `frontend/src/features/<feature>`. Register the route in [router.tsx](../frontend/src/app/router.tsx). Add a navigation link only for a destination people need regularly. Use a link for navigation and a button for an action.
3. Return a fragment. The shell already supplies the skip link, one main landmark, responsive gutters and 24px between sections. Start with one `PageHeader`. Give it a short title, an optional sentence that helps someone decide what to do and at most one primary action. Let actions wrap.
4. Start with a single column. Group related information inside one bordered white panel. Keep headings and supporting copy outside panels when they describe the entire page. Avoid nested cards, decorative banners, gradients on panels and extra statistics that do not help the task.
5. Keep permissions and data in their existing layers. Read [the architecture notes](architecture.md) for the API and authentication boundaries.

This small detail screen uses the same primitives as the demo. The parent owns the record and the edit action.

```tsx
import { PageHeader, StatusBadge } from "@/components/patterns/Page";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function DraftPage({
  name,
  onEdit,
}: {
  name: string;
  onEdit: () => void;
}) {
  return (
    <>
      <PageHeader
        title={name}
        actions={<Button onClick={onEdit}>Edit draft</Button>}
      />
      <Card className="gap-3 p-5 shadow-none">
        <h2>Review</h2>
        <StatusBadge tone="neutral" label="Draft" />
        <p>Finish the draft before sending it for review.</p>
      </Card>
    </>
  );
}
```

## Choose the portal style

Open **Components** and use **Style** to compare the two palettes. The choice applies across the demo until you reload. The default is School Portal blue. To start a new app with the neutral Employee Portal palette, set `data-theme="employee"` on the `html` element in `frontend/index.html`. Set the theme once for the whole app so menus and sheets use it too.

- **Employee Portal** supplies the warm background, compact controls, 28px page heading, scrolling list layout and motion. The neutral palette uses near-black actions, grey selection and monochrome charts.
- **School Portal** adds blue actions, a navy hover, a tinted active link with a left edge, coloured series and labelled status tones. Keep status words visible in both styles.
- **Dashboards** use `dashboard-grid` and a `Card` with `dashboard-panel` for related summaries. The Employee Portal home layout uses 24px padding, 24px corners and a soft shadow, reducing to 20px on phones. Keep tables, forms and working panels compact.

[Compare the neutral controls](images/employee.png) with [the blue controls](images/components.png).

## Reuse the controls

Open the [component catalogue](../frontend/src/features/chart-demo/components/ComponentCatalogue.tsx) to see how search, paging and copying work together. Search by name in the running example and copy the import path. Keep the catalogue names in sync when adding or removing a shared control.

| Need                 | Use                                                                                                                                                                     |
| -------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Short set of options | `NativeSelect` or `Select` with a visible label.                                                                                                                        |
| Searchable choices   | `ChoiceCombobox` with stable values and readable labels.                                                                                                                |
| Filtered results     | `ListPanel` with `ListFilters` in the toolbar, `ListEmptyState` for no matches and `ListPagination` in the footer. Return to page one when search or page size changes. |
| Reload or copy       | `RefreshButton` with a query refetch callback, or `CopyValue` next to the visible value.                                                                                |
| Secondary detail     | `Sheet` with a title, Escape to close and focus returned to the trigger.                                                                                                |

## Visual rules

Use the semantic utilities in `styles.css`. Change colours there when adapting Stack to a new brand. Keep hex values and one-off shadows out of feature code.

| Element           | Default                                                                                                                                                                                              |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Canvas and panels | Warm `bg-background`, white `bg-card`, `border`, `rounded-lg` (8px) and `shadow-none`. Use `border-input` for fields.                                                                                |
| Type              | System font, 14px body, 28px page heading, 17px section heading, 13px table cells and 12px supporting labels. Use sentence case and British English.                                                 |
| Spacing           | Work in 4px steps. Use `gap-2` for controls, `gap-4` between panels, `p-4` or `p-5` inside. Avoid fixed content widths.                                                                              |
| Actions           | Use the theme’s primary `Button` for the main action. Use `outline` for an alternative, `ghost` for quiet utilities and `destructive` for irreversible actions. Confirm deletion with `AlertDialog`. |
| Icons             | Use Lucide at 16–20px. Hide decorative icons from assistive technology. Name icon-only buttons and give them a visible tooltip or title.                                                             |
| Status            | Use `StatusBadge` with a plain label. Use `neutral` for drafts, `info` for work in progress, `success` for completed work, `warning` when action is due and `danger` for failures.                   |
| Movement          | Keep hover and focus changes short. Honour reduced motion. Keep focus visible, including inside scrollable panels.                                                                                   |

## Patterns that hold up with real data

- **Lists** — Use [ListPanel](../frontend/src/components/patterns/ListPanel.tsx) with a meaningful `label`. Put search and filters in `toolbar`, shadcn `Table` inside and a count or pagination in `footer`. The results area scrolls beneath sticky column headings. Right-align numbers with `tabular-nums`. Make the record name a real link. Provide a clear way to reset filters.
- **Forms** — Keep a long form within `max-w-3xl`. Use a visible `Label` linked to each field and connect hints and errors with `aria-describedby`. Mark invalid fields, retain entered values and focus the first error or a linked error summary. Disable repeat submissions while saving. Announce success only once saving succeeds.
- **Charts** — Use `StatCard` for meaningful totals and `ChartContainer` with `var(--chart-1)` through `var(--chart-5)`. Give series names and distinguish similar lines by shape or dashes. Offer the values in a table. Derive filtered totals, rows and exports from the same data. Label any measure that ignores the filter.
- **States** — Keep the heading visible. Announce loading with `role="status"`. Explain an empty result and offer the next step. Use `role="alert"` for a failure and offer a retry where safe. Explain access problems without exposing raw server responses. Enforce access in the API.

## Review before handover

- Try the main task with real interactions, including back, refresh, keyboard-only use and retry. Check the visible result against the underlying data.
- Check 320px, tablet and desktop widths. The sidebar becomes a sheet below 1024px. Long names wrap, controls stay reachable and only wide tables scroll horizontally.
- Check one main landmark, one h1, heading order, labels, focus return after a dialog, legible contrast and a text equivalent for every colour cue.
- Run the project checks and inspect the rendered page. Report what was exercised and any state that could not be verified.

## Example request for an AI assistant

> Build a requests page where staff can find a draft and continue editing. Read AGENTS.md and this guide first. Follow the sample data page for layout, add a labelled search field and a status filter, and link each draft by name. Keep filters when returning from a draft. Include loading, no matches and retry states. Check keyboard use and narrow screens, then show the result.
