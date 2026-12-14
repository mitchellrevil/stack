import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import {
  ChartSpline,
  Layers,
  LayoutGrid,
  LogOut,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  Table2,
  UserRound,
} from "lucide-react";
import { useAuth } from "@/auth/context";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const navigation = [
  { to: "/", label: "Charts", icon: ChartSpline },
  { to: "/data", label: "Sample data", icon: Table2 },
  { to: "/components", label: "Components", icon: LayoutGrid },
] as const;

export function AppShell({ children }: { children: ReactNode }) {
  const { enabled, user, signOut } = useAuth();
  const [collapsed, setCollapsed] = useState(false);
  const [open, setOpen] = useState(false);

  // Both menus use the same destinations. Keep the selected period between views.
  function menu(compact: boolean) {
    return (
      <>
        <nav aria-label="Main" className="flex-1 space-y-1 overflow-y-auto p-3">
          {navigation.map(({ to, label, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              search
              activeOptions={{ exact: true, includeSearch: false }}
              className="shell-link"
              title={compact ? label : undefined}
              onClick={() => setOpen(false)}
            >
              <Icon size={17} aria-hidden />
              <span className={compact ? "sr-only" : undefined}>{label}</span>
            </Link>
          ))}
        </nav>
        <div className="flex flex-wrap items-center justify-center gap-2 border-t p-3">
          <span
            className="grid size-8 place-items-center rounded-full bg-muted"
            title={user.name}
          >
            <UserRound size={16} aria-hidden />
          </span>
          <span
            className={
              compact ? "sr-only" : "min-w-0 flex-1 truncate font-medium"
            }
          >
            {user.name}
          </span>
          {enabled && (
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label="Sign out"
              title="Sign out"
              onClick={() => void signOut()}
            >
              <LogOut />
            </Button>
          )}
        </div>
      </>
    );
  }

  const brand = (
    <span className="flex items-center gap-2 text-lg font-semibold tracking-tight">
      <Layers className="text-primary" aria-hidden />
      Stack
    </span>
  );
  const toggleLabel = collapsed ? "Expand navigation" : "Collapse navigation";
  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[auto_minmax(0,1fr)]">
      <a
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-card focus:p-3"
        href="#main-content"
      >
        Skip to main content
      </a>
      <aside
        className={`sticky top-0 hidden h-dvh flex-col border-r bg-card lg:flex ${collapsed ? "w-16" : "w-60"}`}
      >
        <div className="flex h-16 items-center justify-between border-b px-4">
          {!collapsed && brand}
          <Button
            size="icon-sm"
            variant="ghost"
            title={toggleLabel}
            aria-label={toggleLabel}
            aria-expanded={!collapsed}
            onClick={() => setCollapsed(!collapsed)}
          >
            {collapsed ? <PanelLeftOpen /> : <PanelLeftClose />}
          </Button>
        </div>
        {menu(collapsed)}
      </aside>
      <div className="flex items-center gap-3 border-b bg-card px-4 py-3 lg:hidden">
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" aria-label="Open navigation">
              <Menu />
            </Button>
          </SheetTrigger>
          <SheetContent
            side="left"
            className="gap-0 bg-card"
            aria-describedby={undefined}
          >
            <SheetTitle className="border-b p-4">{brand}</SheetTitle>
            {menu(false)}
          </SheetContent>
        </Sheet>
        {brand}
      </div>
      <main
        id="main-content"
        tabIndex={-1}
        className="mx-auto flex w-full min-w-0 max-w-[1440px] flex-col gap-6 p-[clamp(1rem,3vw,2.5rem)]"
      >
        {children}
      </main>
    </div>
  );
}
