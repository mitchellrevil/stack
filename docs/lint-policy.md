# Lint policy

Bun runs the rules in `frontend/.oxlintrc.json` natively with type information. The filename lets Bun recognise the configuration format. Run `bun run bun lint --no-script --doctor` from `frontend` to check rule support after upgrades.

The pinned canary supports 354 rules in this configuration. It lacks the JSDoc plugin, so those checks are excluded. Bun also runs a separate type check. Ruff checks Python.

Style and restriction categories are not enabled wholesale: they contain conflicting export conventions and bans on ordinary language features. Nursery rules are experimental and are enabled only where inherited from the previous configuration. Plugins for unused frameworks and test runners are not enabled. Imported shadcn source keeps its upstream conventions and remains excluded from linting; Bun type-checks it.

Explicit exclusions:

- `react/react-in-jsx-scope`: React uses the automatic JSX runtime.
- `typescript/prefer-readonly-parameter-types`: Do not require deep readonly wrappers on framework and component contracts.
- `react-perf/jsx-no-new-function-as-prop`: Do not add callbacks and memoisation without evidence of a rendering bottleneck.
- `react-perf/jsx-no-new-object-as-prop`: Do not memoise ordinary props solely to satisfy a lint rule.
- `react-perf/jsx-no-new-array-as-prop`: Do not memoise ordinary props solely to satisfy a lint rule.
- `react-perf/jsx-no-jsx-as-prop`: Passing JSX as component props is part of the component library API.
- `react/jsx-no-constructed-context-values`: Memoising every provider value needs evidence of avoidable rerenders.
- `max-lines-per-function`: Component length alone does not establish a useful extraction boundary.
- `typescript/no-confusing-void-expression`: Allow concise callbacks that return void.
- `typescript/strict-boolean-expressions`: Allow idiomatic checks for optional values and fallback text.
- `jsx-a11y/prefer-tag-over-role`: A loading status paragraph is valid ARIA; output is for a calculation result.
- `import/no-unassigned-import`: CSS imports deliberately have side effects.
- `unicorn/prefer-query-selector`: getElementById is appropriate for the single React mount point.
- `unicorn/prefer-top-level-await`: Keep startup error handling inside the existing start function.

Deprecated API use is reported as a warning. The existing Recharts `Cell` use is deprecated upstream; replacing that chart API is separate from this tooling change.

Two former React Compiler configuration rules have no native Bun equivalent. This app does not configure those compiler options. JavaScript strict mode covers the former duplicate-argument and legacy-octal rules.
