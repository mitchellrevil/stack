import { useNavigate, useSearch } from "@tanstack/react-router";
import { ArrowDownToLine, CheckCheck, Inbox, TrendingUp } from "lucide-react";
import { PageHeader, StatCard } from "@/components/patterns/Page";
import { Button } from "@/components/ui/button";
import { NativeSelect } from "@/components/ui/native-select";
import { useCharts } from "./hooks/useCharts";
import { ActivityCharts } from "./components/ActivityCharts";
import { ActivityTable } from "./components/ActivityTable";
import { ChannelChart } from "./components/ChannelChart";

export function ChartDemoPage({ showTable = false }: { showTable?: boolean }) {
  const charts = useCharts();
  const { months = 6 } = useSearch({ from: "__root__" });
  const navigate = useNavigate();
  const title = showTable ? "Sample data" : "Request activity";

  if (charts.isPending) {
    return (
      <>
        <PageHeader title={title} />
        <p role="status">Loading activity…</p>
      </>
    );
  }
  if (charts.isError) {
    return (
      <>
        <PageHeader title={title} />
        <div role="alert" className="rounded-lg border bg-card p-4">
          <p>
            We could not load the activity data. Check your connection and try
            again.
          </p>
          <Button className="mt-4" onClick={() => void charts.refetch()}>
            Try again
          </Button>
        </div>
      </>
    );
  }

  // The table, metrics, charts and export all use the same selected months.
  const activity = charts.data.activity.slice(-months);
  const requests = activity.reduce((sum, row) => sum + row.requests, 0);
  const completed = activity.reduce((sum, row) => sum + row.completed, 0);
  const rate = requests ? Math.round((completed / requests) * 100) : 0;

  function downloadData() {
    const csv = [
      "Month,Requests,Completed",
      ...activity.map((row) => `${row.month},${row.requests},${row.completed}`),
    ].join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "sample-activity.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <>
      <PageHeader
        title={title}
        description={
          showTable
            ? "Monthly figures behind the activity charts."
            : "Requests received and completed in the sample dataset."
        }
        actions={
          <>
            <NativeSelect
              aria-label="Period"
              className="bg-card"
              value={months}
              onChange={(event) =>
                void navigate({
                  to: showTable ? "/data" : "/",
                  search: { months: Number(event.target.value) },
                })
              }
            >
              <option value="6">Last 6 months</option>
              <option value="3">Last 3 months</option>
            </NativeSelect>
            <Button disabled={activity.length === 0} onClick={downloadData}>
              <ArrowDownToLine /> Export CSV
            </Button>
          </>
        }
      />
      {activity.length === 0 ? (
        <p role="status" className="rounded-lg border bg-card p-4">
          No activity for this period. Try a different period.
        </p>
      ) : showTable ? (
        <ActivityTable activity={activity} onRefresh={() => charts.refetch()} />
      ) : (
        <>
          <div className="dashboard-grid sm:grid-cols-3">
            <StatCard
              label="Total requests"
              value={requests.toLocaleString("en-GB")}
              icon={Inbox}
            />
            <StatCard
              label="Completed"
              value={completed.toLocaleString("en-GB")}
              icon={CheckCheck}
            />
            <StatCard
              label="Completion rate"
              value={`${rate}%`}
              icon={TrendingUp}
            />
          </div>
          <div className="dashboard-grid xl:grid-cols-[minmax(0,2fr)_minmax(18rem,1fr)]">
            <ActivityCharts activity={activity} />
            <ChannelChart channels={charts.data.channels} />
          </div>
        </>
      )}
    </>
  );
}
