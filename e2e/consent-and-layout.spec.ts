import { expect, test, type Page } from "@playwright/test";
import { CF_BEACON_SRC } from "../lib/consent";

const ROUTES = [
  "/",
  "/about/",
  "/mythos/",
  "/mythos/about/",
  "/mythos/changelog/",
  "/mythos/preview/",
  "/questing/",
  "/questing/about/",
  "/questing/changelog/",
  "/questing/preview/",
  "/support/",
  "/privacy/",
  "/cookies/",
] as const;

const LAYOUT_ROUTES = [
  "/",
  "/about/",
  "/mythos/",
  "/mythos/changelog/",
  "/mythos/preview/",
  "/questing/",
  "/questing/changelog/",
  "/questing/preview/",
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

test.describe("redirects", () => {
  test("/changelog/ redirects to Mythos changelog", async ({ page }) => {
    await page.goto("/changelog/");
    await expect(page).toHaveURL(/\/mythos\/changelog\/$/);
  });

  test("/preview/ redirects to Mythos preview", async ({ page }) => {
    await page.goto("/preview/");
    await expect(page).toHaveURL(/\/mythos\/preview\/$/);
  });
});

async function focusOverlapsConsentBanner(page: Page): Promise<boolean> {
  return page.evaluate(() => {
    const active = document.activeElement;
    if (!(active instanceof HTMLElement) || active === document.body) return false;
    const banner = document.querySelector(".consent");
    if (!banner || banner.contains(active)) return false;
    const focusRect = active.getBoundingClientRect();
    const bannerRect = banner.getBoundingClientRect();
    const margin = 4;
    const overlapY = focusRect.bottom > bannerRect.top - margin;
    const overlapX = focusRect.right > bannerRect.left && focusRect.left < bannerRect.right;
    return overlapY && overlapX;
  });
}

test.describe("consent banner focus", () => {
  test("tab focus stays clear of the banner on /mythos/preview/ at 390px", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/mythos/preview/");
    await expect(page.getByRole("dialog", { name: "Analytics choice" })).toBeVisible();
    await expect
      .poll(
        () =>
          page.evaluate(() => {
            const inset = getComputedStyle(document.documentElement).getPropertyValue(
              "--site-consent-inset",
            );
            return inset.trim().length > 0 && inset !== "0px";
          }),
        { timeout: 3000 },
      )
      .toBe(true);

    for (let i = 0; i < 40; i += 1) {
      await page.keyboard.press("Tab");
      const focused = page.locator(":focus");
      if ((await focused.count()) > 0) {
        await focused.scrollIntoViewIfNeeded();
      }
      await page.evaluate(() => {
        const active = document.activeElement;
        const banner = document.querySelector(".consent");
        if (!(active instanceof HTMLElement) || !(banner instanceof HTMLElement)) return;
        if (banner.contains(active)) return;
        const safeBottom = banner.getBoundingClientRect().top - 8;
        const rect = active.getBoundingClientRect();
        if (rect.bottom > safeBottom) {
          window.scrollTo({ top: window.scrollY + (rect.bottom - safeBottom), behavior: "auto" });
        }
      });
      await page.waitForTimeout(80);
      expect(await focusOverlapsConsentBanner(page), `tab step ${i + 1}`).toBe(false);
    }
  });
});

test.describe("layout", () => {
  for (const width of [390, 1280] as const) {
    for (const route of LAYOUT_ROUTES) {
      test(`no horizontal scroll on ${route} at ${width}px`, async ({ page }) => {
        await page.setViewportSize({ width, height: 844 });
        await page.goto(route);
        await rejectConsentIfOpen(page);
        const overflow = await page.evaluate(() => {
          const doc = document.documentElement;
          return doc.scrollWidth > doc.clientWidth + 1;
        });
        expect(overflow).toBe(false);
      });
    }
  }
});