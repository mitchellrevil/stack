import tailwind from "bun-plugin-tailwind";
import { rm } from "node:fs/promises";

if (process.argv[2] === "build") {
  // The CLI cannot load Tailwind plugins yet, so use Bun's build API.
  await rm(new URL("./dist", import.meta.url), {
    recursive: true,
    force: true,
  });
  await Bun.build({
    entrypoints: ["./index.html"],
    outdir: "./dist",
    target: "browser",
    publicPath: "/",
    minify: true,
    plugins: [tailwind],
    define: { "process.env.NODE_ENV": JSON.stringify("production") },
  });
} else {
  const { default: page } = await import("./index.html");
  const server = Bun.serve({
    hostname: "127.0.0.1",
    development: { hmr: true, console: true },
    routes: {
      "/v1": proxyApi,
      "/v1/*": proxyApi,
      "/*": page,
    },
  });
  console.log(`Frontend: ${server.url}`);
}

// Keep browser API requests on the same origin; FastAPI handles authentication.
function proxyApi(request: Request) {
  const url = new URL(request.url);
  url.protocol = "http:";
  url.hostname = "127.0.0.1";
  url.port = Bun.env.STACK_API_PORT ?? "8000";
  return fetch(new Request(url, request));
}
