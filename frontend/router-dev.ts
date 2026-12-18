import type { BunPlugin } from "bun";

// Bun 1.4.5 hot reload evaluates the router and its client loader in the
// wrong order. Bundle that cycle together, keeping Fast Refresh for our pages.
// Only bunfig's development server loads this plugin.
export default {
  name: "router-dev",
  setup(build) {
    build.onLoad(
      {
        filter:
          /[\\/]@tanstack[\\/]react-router[\\/]dist[\\/]esm[\\/]index\.dev\.js$/u,
      },
      async ({ path }) => {
        const result = await Bun.build({
          entrypoints: [path],
          target: "browser",
          external: ["react", "react-dom"],
        });
        return { contents: await result.outputs[0].text(), loader: "js" };
      },
    );
  },
} satisfies BunPlugin;
