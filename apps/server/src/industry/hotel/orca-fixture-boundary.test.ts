import { afterEach, expect, it, vi } from "vitest";
import { hotelBizAdapter } from "./service-front-adapter.js";

afterEach(() => vi.unstubAllEnvs());

it("never supplies sample prices, memberships, orders or codes in a normal workspace", async () => {
  vi.stubEnv("NODE_ENV", "development");
  vi.stubEnv("WORKLOOM_TEST_FIXTURES", "0");
  const ctx = { workspaceId: "hotel-workspace", cUserId: "guest", memberId: "member" };
  expect(await hotelBizAdapter.queryCatalog(ctx)).toMatchObject({ items: [], demo: false });
  expect(await hotelBizAdapter.queryOrder(ctx)).toMatchObject({ orders: [], demo: false });
  expect(await hotelBizAdapter.queryMember(ctx)).toMatchObject({ member: null, demo: false });
  expect(hotelBizAdapter.identity).toBeUndefined();
  vi.stubEnv("NODE_ENV", "production");
  vi.stubEnv("WORKLOOM_TEST_FIXTURES", "1");
  expect(hotelBizAdapter.identity).toBeUndefined();
  expect(await hotelBizAdapter.queryCatalog(ctx)).toMatchObject({ items: [], demo: false });
});
