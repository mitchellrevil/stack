import { useState } from "react";
import { CopyValue } from "@/components/patterns/CopyValue";
import { ListFilters } from "@/components/patterns/ListFilters";
import { ListPagination } from "@/components/patterns/ListPagination";
import { ListEmptyState, ListPanel } from "@/components/patterns/ListPanel";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

// Keep these names in sync with components/ui without bundling unused controls.
const controls = [
  "accordion",
  "alert-dialog",
  "alert",
  "aspect-ratio",
  "attachment",
  "avatar",
  "badge",
  "breadcrumb",
  "bubble",
  "button-group",
  "button",
  "calendar",
  "card",
  "carousel",
  "chart",
  "checkbox",
  "collapsible",
  "combobox",
  "command",
  "context-menu",
  "dialog",
  "direction",
  "drawer",
  "dropdown-menu",
  "empty",
  "field",
  "form",
  "hover-card",
  "input-group",
  "input-otp",
  "input",
  "item",
  "kbd",
  "label",
  "marker",
  "menubar",
  "message-scroller",
  "message",
  "native-select",
  "navigation-menu",
  "pagination",
  "popover",
  "progress",
  "radio-group",
  "resizable",
  "scroll-area",
  "select",
  "separator",
  "sheet",
  "sidebar",
  "skeleton",
  "slider",
  "sonner",
  "spinner",
  "switch",
  "table",
  "tabs",
  "textarea",
  "toggle-group",
  "toggle",
  "tooltip",
];

export function ComponentCatalogue() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const term = search.trim().toLowerCase().replaceAll(" ", "-");
  const matches = controls.filter((name) => name.includes(term));
  const start = (page - 1) * pageSize;

  function filter(value: string) {
    setSearch(value);
    setPage(1);
  }

  return (
    <section className="min-w-0 space-y-3">
      <h2>UI component library</h2>
      <ListPanel
        label="UI components"
        toolbar={
          <ListFilters
            searchLabel="Find a component"
            search={search}
            onSearchChange={filter}
            onClear={
              search && matches.length > 0 ? () => filter("") : undefined
            }
          />
        }
        footer={
          <ListPagination
            page={page}
            pageSize={pageSize}
            total={matches.length}
            onPageChange={setPage}
            onPageSizeChange={(size) => {
              setPageSize(size);
              setPage(1);
            }}
          />
        }
      >
        {matches.length === 0 ? (
          <ListEmptyState
            title="No matching components"
            onClear={() => filter("")}
          />
        ) : (
          <Table aria-label="Component import paths">
            <TableHeader>
              <TableRow>
                <TableHead scope="col">Component</TableHead>
                <TableHead scope="col">Import path</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {matches.slice(start, start + pageSize).map((name) => {
                const path = `@/components/ui/${name}`;
                return (
                  <TableRow key={name}>
                    <th scope="row" className="text-left font-medium">
                      {name}
                    </th>
                    <TableCell>
                      <div className="flex items-center justify-between gap-2">
                        <code>{path}</code>
                        <CopyValue label={`${name} import path`} value={path} />
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        )}
      </ListPanel>
    </section>
  );
}
