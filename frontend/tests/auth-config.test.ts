import { expect, test } from "bun:test";
import { authConfigSchema } from "../src/api/contracts";

const demo = { enabled: false, clientId: "", tenantId: "", scope: "" };

test("accepts the public demo configuration", () => {
  expect(authConfigSchema.parse(demo)).toEqual(demo);
});

test("rejects a configured client in demo mode", () => {
  expect(
    authConfigSchema.safeParse({ ...demo, clientId: "configured" }).success,
  ).toBe(false);
});
