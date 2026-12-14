import { ListPanel } from "@/components/patterns/ListPanel";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { ChartSummary } from "../api/charts";

export function ActivityTable({
  activity,
}: {
  activity: ChartSummary["activity"];
}) {
  return (
    <ListPanel
      label="Sample activity"
      toolbar={<h2>Monthly activity</h2>}
      footer={<span role="status">{activity.length} months shown</span>}
    >
      <Table aria-label="Sample activity" className="tabular-nums">
        <TableHeader>
          <TableRow>
            <TableHead scope="col">Month</TableHead>
            <TableHead scope="col" className="text-right">
              Requests
            </TableHead>
            <TableHead scope="col" className="text-right">
              Completed
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {activity.map((row) => (
            <TableRow key={row.month}>
              <th scope="row" className="text-left font-medium">
                {row.month}
              </th>
              <TableCell className="text-right">
                {row.requests.toLocaleString("en-GB")}
              </TableCell>
              <TableCell className="text-right">
                {row.completed.toLocaleString("en-GB")}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </ListPanel>
  );
}
