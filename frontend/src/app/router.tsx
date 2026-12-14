// Keep routes thin. Each page and its components live with their feature.
import {
  createRootRoute,
  createRoute,
  createRouter,
  Outlet,
} from "@tanstack/react-router";
import { AppShell } from "@/app/AppShell";
import { ChartDemoPage } from "@/features/chart-demo/ChartDemoPage";
import { ComponentExamples } from "@/features/chart-demo/components/ComponentExamples";

const rootRoute = createRootRoute({
  component: () => (
    <AppShell>
      <Outlet />
    </AppShell>
  ),
  // Share the demo period across links, reloads and browser history.
  validateSearch: (search): { months?: number } =>
    search.months === 3 ? { months: 3 } : {},
});
const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: ChartDemoPage,
});
const dataRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/data",
  component: () => <ChartDemoPage showTable />,
});
const componentsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/components",
  component: ComponentExamples,
});
export const router = createRouter({
  routeTree: rootRoute.addChildren([indexRoute, dataRoute, componentsRoute]),
});
declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
