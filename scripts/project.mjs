// All paths come from this file, so commands work from a checkout with spaces.
const root = import.meta.dir + "/..";
const backend = root + "/backend";
const frontend = root + "/frontend";
const windows = process.platform === "win32";
const python =
  backend + (windows ? "/.venv/Scripts/python.exe" : "/.venv/bin/python");

function run(command, args, cwd) {
  const result = Bun.spawnSync(
    [command === "bun" ? process.execPath : command, ...args],
    {
      cwd,
      stdio: ["inherit", "inherit", "inherit"],
    },
  );
  if (!result.success) {
    throw new Error(
      `${command} ${args.join(" ")} failed. Fix the error above and try again.`,
    );
  }
}

async function setup() {
  // Check prerequisites before downloading anything. Do not change global tools.
  const systemPython = windows ? "python" : "python3";
  run(
    systemPython,
    [
      "-c",
      'import sys; assert sys.version_info >= (3, 11), "Python 3.11 or later is required"',
    ],
    root,
  );
  if (!(await Bun.file(python).exists())) {
    run(systemPython, ["-m", "venv", backend + "/.venv"], root);
  }

  run(python, ["-m", "pip", "install", "-r", "requirements-dev.txt"], backend);
  // Run dependency install scripts under Bun even on machines with Node installed.
  run("bun", ["--bun", "install", "--frozen-lockfile"], frontend);
  const env = Bun.file(backend + "/.env");
  if (!(await env.exists())) {
    await Bun.write(env, Bun.file(backend + "/.env.example"));
  }
  console.log(
    "\nSetup complete. Run bun run dev, then open http://localhost:5173.",
  );
}

function dev() {
  // Spawn actual executables rather than a package-manager shell so Ctrl+C can stop both.
  // Uvicorn runs without a reload subprocess; restart after backend edits.
  const stdio = ["inherit", "inherit", "inherit"];
  const children = [
    Bun.spawn(
      [
        python,
        "-m",
        "uvicorn",
        "app.main:app",
        "--host",
        "127.0.0.1",
        "--port",
        Bun.env.STACK_API_PORT ?? "8000",
      ],
      { cwd: backend, stdio },
    ),
    Bun.spawn(
      [
        frontend + "/node_modules/.bin/" + (windows ? "bun.exe" : "bun"),
        "--hot",
        "frontend.ts",
      ],
      { cwd: frontend, stdio },
    ),
  ];

  let stopping = false;

  function stop(code = 0) {
    if (stopping) {
      return;
    }

    stopping = true;
    process.exitCode = code;
    for (const child of children) {
      child.kill();
    }
  }

  process.on("SIGINT", () => stop());
  process.on("SIGTERM", () => stop());
  for (const child of children) {
    void child.exited.then(stop);
  }
}

function format(check) {
  run(
    "bun",
    [
      "fmt",
      ...(check ? ["--check"] : []),
      ".",
      "!frontend/src/components/ui",
      "!frontend/src/hooks/use-mobile.ts",
    ],
    root,
  );
  run(
    python,
    ["-m", "ruff", "format", ...(check ? ["--check"] : []), "."],
    backend,
  );
}

function pythonTests() {
  run(python, ["-m", "unittest", "discover", "-s", "tests"], backend);
}

try {
  if (!Bun.semver.satisfies(Bun.version, ">=1.4.5")) {
    throw new Error("Install Bun 1.4.5 or later first.");
  }

  switch (Bun.argv[2]) {
    case "setup":
      await setup();
      break;
    case "dev":
      dev();
      break;
    case "format":
    case "format:check":
      format(Bun.argv[2] === "format:check");
      break;
    case "test":
      run("bun", ["run", "test"], frontend);
      pythonTests();
      break;
    case "lint":
      run("bun", ["run", "lint"], frontend);
      run(python, ["-m", "ruff", "check", "."], backend);
      break;
    case "check":
      run("bun", ["run", "check"], frontend);
      run(python, ["-m", "ruff", "check", "."], backend);
      pythonTests();
      format(true);
      break;
    default:
      throw new Error("Unknown project command.");
  }
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
