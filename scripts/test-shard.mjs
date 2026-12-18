// Both jobs read the same history and update only their own timing file.
const [shard, other] = Bun.argv.slice(2);
const base = Bun.env.PR_BASE;
const selection = [];
if (base) {
  const changes =
    await Bun.$`git diff --name-only ${base} HEAD -- ../package.json package.json bun.lock tsconfig.json bunfig.toml ../backend ../.github ../scripts`.text();
  if (!changes) selection.push(`--changed=${base}`);
}
await Bun.$`mkdir -p .tmp/test-times`;
await Bun.$`${process.execPath} test ./tests --parallel --pass-with-no-tests --shard=${shard}/2 --timings=.tmp/test-times/shard-${shard}.json --timings=.tmp/test-times/shard-${other}.json --update-timings ${selection}`;
