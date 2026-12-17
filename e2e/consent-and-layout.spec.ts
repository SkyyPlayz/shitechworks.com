import { expect, test, type Page } from "@playwright/test";
import { CF_BEACON_SRC } from "../lib/consent";

const ROUTES = [
  "/",
  "/mythos/",
  "/mythos/about/",
  "/questing/",
  "/questing/about/",
  "/changelog/",
  "/support/",
  "/privacy/",
  "/cookies/",
  "/preview/",
] as const;

const THIRD_PARTY_HOST = "static.cloudflareinsights.com";

async function thirdPartyUrls(page: Page): Promise<string[]> {
  return page.evaluate((blocked) => {
    return performance.getEntriesByType("resource").flatMap((entry) => {
      try {
        const url = new URL(entry.name);
        if (url.hostname === blocked) return [entry.name];
        return [];
      } catch {
        return [];
      }
    });
  }, THIRD_PARTY_HOST);
}

async function hasBeacon(page: Page): Promise<boolean> {
  return page.evaluate(() => document.getElementById("cf-web-analytics-beacon") !== null);
}

async function rejectConsentIfOpen(page: Page) {
  const reject = page.getByRole("button", { name: "Reject" });
  if (await reject.isVisible().catch(() => false)) {
    await reject.click();
  }
}

test.describe("consent and third-party requests", () => {
  test("no third-party analytics before Accept on each route", async ({ page }) => {
    for (const route of ROUTES) {
      await page.goto(route);
      await rejectConsentIfOpen(page);
      await page.waitForTimeout(300);
      expect(await thirdPartyUrls(page), route).toEqual([]);
      expect(await hasBeacon(page), route).toBe(false);
    }
  });

  test("Accept loads the beacon when a token is configured", async ({ page }) => {
    test.skip(!process.env.NEXT_PUBLIC_CF_BEACON_TOKEN, "Beacon token not set in CI build");

    await page.goto("/");
    await page.getByRole("button", { name: "Accept" }).click();
    await expect
      .poll(async () => hasBeacon(page), { timeout: 5000 })
      .toBe(true);
    const src = await page.$eval("#cf-web-analytics-beacon", (el) => (el as HTMLScriptElement).src);
    expect(src).toContain(CF_BEACON_SRC);
  });

  test("Reject keeps the beacon off", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Reject" }).click();
    await page.waitForTimeout(400);
    expect(await hasBeacon(page)).toBe(false);
    expect(await thirdPartyUrls(page)).toEqual([]);
  });

  test("GPC blocks the beacon", async ({ page, context }) => {
    await context.addInitScript(() => {
      Object.defineProperty(navigator, "globalPrivacyControl", {
        get: () => true,
        configurable: true,
      });
    });
    await page.goto("/");
    await page.waitForTimeout(400);
    expect(await hasBeacon(page)).toBe(false);
    await page.getByRole("button", { name: "Cookie settings" }).click();
    await expect(page.getByText("Global Privacy Control")).toBeVisible();
  });
});

test.describe("layout", () => {
  for (const route of ["/", "/mythos/", "/questing/"]) {
    test(`no horizontal scroll on ${route}`, async ({ page }) => {
      await page.goto(route);
      await rejectConsentIfOpen(page);
      const overflow = await page.evaluate(() => {
        const doc = document.documentElement;
        return doc.scrollWidth > doc.clientWidth + 1;
      });
      expect(overflow).toBe(false);
    });
  }
});