import { Pie, PieChart } from "recharts";
import { Card } from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import type { ChartSummary } from "../api/charts";

export function ChannelChart({
  channels,
}: {
  channels: ChartSummary["channels"];
}) {
  return (
    <Card className="dashboard-panel min-w-0 gap-3">
      <h2>Request channels</h2>
      {channels.length === 0 ? (
        <p role="status">No channel data available.</p>
      ) : (
        <>
          <div className="relative">
            <ChartContainer
              config={{ count: { label: "Share" } }}
              className="mx-auto aspect-auto h-[220px] w-full"
              aria-label="Channel share across all months"
            >
              <PieChart accessibilityLayer>
                <ChartTooltip
                  content={<ChartTooltipContent nameKey="name" hideLabel />}
                />
                <Pie
                  data={channels}
                  dataKey="count"
                  nameKey="name"
                  innerRadius={65}
                  outerRadius={90}
                  paddingAngle={4}
                  strokeWidth={0}
                  isAnimationActive={false}
                />
              </PieChart>
            </ChartContainer>
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-semibold">
                {channels.reduce((sum, channel) => sum + channel.count, 0)}%
              </span>
              <span className="mt-1 text-xs text-muted-foreground">
                all months
              </span>
            </div>
          </div>
          <div className="space-y-2">
            {channels.map((channel) => (
              <div
                key={channel.name}
                className="flex items-center justify-between text-sm"
              >
                <span className="flex items-center gap-2 text-muted-foreground">
                  <i
                    className="size-2 rounded-full"
                    style={{ background: channel.fill }}
                  />
                  {channel.name}
                </span>
                <span className="tabular-nums font-medium">
                  {channel.count}%
                </span>
              </div>
            ))}
          </div>
        </>
      )}
    </Card>
  );
}
