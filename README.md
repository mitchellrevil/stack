# Stack

![Chart demo](docs/images/charts.png)

![Component samples](docs/images/components.png)

## Setup

Install [Git](https://git-scm.com/downloads), [Bun 1.4.5+](https://bun.sh/) and [Python 3.11+](https://www.python.org/downloads/). On Windows, select **Add Python to PATH** and reopen your terminal.

```sh
git clone https://github.com/mitchellrevil/stack.git my-app
cd my-app
bun run setup
bun run dev
```

Open **http://localhost:5173**. API docs: **http://127.0.0.1:8000/docs**. If port 8000 is busy, set `STACK_API_PORT` before starting development. The API and frontend proxy use the same port setting.

Setup installs packages, creates `backend/.venv` and copies the example settings to `backend/.env` if it does not exist.

Press **Ctrl+C** to stop. Frontend changes reload automatically. Restart after changing Python code or backend settings.

## Working with AI

Describe who will use the page and what they need to do. [AGENTS.md](AGENTS.md) directs your assistant to the [page style guide](docs/page-style-guide.md) for layout, colours, accessibility and a worked example.

Run the demo to explore the charts at `/`, the table at `/data` and the searchable UI library at `/components`. Use **Style** there to compare Employee Portal and School Portal. [See the mobile layout](docs/images/mobile.png).

## Frontend structure

Each feature keeps its page, components, API calls and hooks together. Shared controls live in `components/ui`. `app` connects routes and providers; `api` handles requests; `auth` handles sign-in and permissions.

## Packages

| Package                                                                                                           | Purpose                                                     |
| ----------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| React and TypeScript                                                                                              | Components and checked types.                               |
| TanStack Router                                                                                                   | Typed routes.                                               |
| TanStack Query                                                                                                    | API loading, errors and caching.                            |
| shadcn/ui, Radix and Base UI                                                                                      | Editable UI components with built-in interaction behaviour. |
| Tailwind, `cn`, class-variance-authority and tw-animate-css                                                       | Styling, class merging, variants and animations.            |
| Recharts and Lucide                                                                                               | Charts and icons.                                           |
| Zod                                                                                                               | API response validation.                                    |
| MSAL                                                                                                              | Entra sign-in and token renewal.                            |
| React Hook Form and resolvers                                                                                     | Forms and schema validation.                                |
| Day Picker, date-fns, Embla, cmdk, Vaul, input-otp, react-resizable-panels, Sonner, next-themes and @shadcn/react | Dependencies of the included shadcn components.             |
| Bun                                                                                                               | Development server, builds, type checks and formatting.     |
| Bun lint                                                                                                          | JavaScript, TypeScript and React linting.                   |

The chart samples use made-up data. No database is needed.

## Sign-in

Edit `backend/.env` and restart. Leave `ENTRA_CLIENT_ID` blank to run without authentication.

```dotenv
ENTRA_CLIENT_ID=your-application-client-id
ENTRA_TENANT_ID=your-tenant-id
ENTRA_API_CLIENT_ID=
ENTRA_SCOPE=access_as_user
```

Follow [the Entra setup steps](docs/authentication.md). The frontend reads its settings from the API. No app role is required. Permission helpers are included for features that need them.

With a client ID set, the API requires a valid access token. Invalid settings or failed sign-in do not disable authentication.

## Folder structure

```text
frontend/src/
  api/                  # Shared HTTP client and common response contracts
  app/                  # App shell, router and providers
  auth/                 # Entra config, token handling and permission helpers
  components/patterns/  # Page headings, metrics, status badges and list panels
  components/ui/        # Full shadcn component source
  features/
    auth/components/    # Sign-in page and permission guard
    chart-demo/
      api/              # Chart response contract and API call
      components/       # The individual charts and examples
      hooks/            # Query hook
      ChartDemoPage.tsx
  hooks/                # Shared shadcn mobile hook
  lib/                  # Small shared UI helper
backend/
  app/
    api/v1/router.py    # Versioned route registration
    routes/             # Auth, health and chart endpoints
    models/             # API response models
    auth.py             # Token validation and permission dependency
    config.py           # Environment settings
    dependencies.py     # Shared FastAPI dependencies
    main.py             # App creation
scripts/project.mjs     # Setup, start and check commands
AGENTS.md               # Guidance for working with an AI assistant
```

See [the architecture notes](docs/architecture.md) for adding a feature, API route or database.

## Checks

```sh
bun run check
bun run format:check
```

`bun run check` runs linting, type checks, the production build, both test suites and formatting checks. Run `bun run lint`, `bun run test`, `bun run typecheck`, `bun run build` or `bun run format:check` separately to narrow down failures.

Setup installs Bun 1.4.5-canary.20261218.1 inside the frontend for built-in linting, testing, type checks, builds and development. The executable reports 1.5.0-canary.1 (9749a871a). Your global Bun installation stays unchanged. Use the project scripts so the pinned binary runs. Python uses Ruff and the standard library's unittest runner.

Use `bun run format` to format application files and Python code. Imported shadcn components keep their upstream formatting.

CI splits the Bun tests across two Linux jobs using timings from successful default-branch runs. Pull requests select affected tests from the import graph. Dependency, configuration and backend changes run the full suite.

See [the lint policy](docs/lint-policy.md) for enabled rule categories and exclusions.
