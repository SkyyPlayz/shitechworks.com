import { expect, test } from "@playwright/test";
import { CF_BEACON_SRC } from "../lib/consent";
import {
  MYTHOS_DESIGN_PREVIEW_PATH,
  MYTHOS_PREVIEW_IFRAME_TITLE,
  MYTHOS_PREVIEW_LOAD_BUTTON_LABEL,
  MYTHOS_PREVIEW_OPEN_FULL_ARIA,
  MYTHOS_PREVIEW_OPEN_FULL_LABEL,
  MYTHOS_PREVIEW_PLACEHOLDER_LEDE,
  MYTHOS_PREVIEW_WIP_LABEL,
} from "../lib/mythos-preview-embed";

const DEFERRED_THIRD_PARTY_HOSTS = [
  "cdn.jsdelivr.net",
  "unpkg.com",
  "fonts.gstatic.com",
  "fonts.googleapis.com",
] as const;

test.describe("Mythos interactive preview page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/mythos/preview/");
    const reject = page.getByRole("button", { name: "Reject" });
    if (await reject.isVisible().catch(() => false)) {
      await reject.click();
    }
  });

  test("serves bundled design preview static HTML", async ({ request }) => {
    const res = await request.get(MYTHOS_DESIGN_PREVIEW_PATH);
    expect(res.status()).toBe(200);
  });

  test("click-to-load defers iframe and third-party until activation", async ({ page }) => {
    const deferredThirdPartyUrls: string[] = [];
    const previewHtmlUrls: string[] = [];
    const iframeUrls: string[] = [];

    page.on("request", (req) => {
      const url = req.url();
      if (DEFERRED_THIRD_PARTY_HOSTS.some((host) => url.includes(host))) {
        deferredThirdPartyUrls.push(url);
      }
      if (url.includes(MYTHOS_DESIGN_PREVIEW_PATH)) {
        previewHtmlUrls.push(url);
      }
      if (req.frame() && req.frame() !== page.mainFrame()) {
        iframeUrls.push(url);
      }
    });

    const embed = page.locator("#mythos-design-preview");

    await expect(page.getByText(MYTHOS_PREVIEW_WIP_LABEL, { exact: true })).toBeVisible();
    await expect(embed.getByText(MYTHOS_PREVIEW_PLACEHOLDER_LEDE)).toBeVisible();
    await expect(embed.locator("iframe")).toHaveCount(0);
    await expect(embed.getByRole("link", { name: MYTHOS_PREVIEW_OPEN_FULL_LABEL })).toHaveCount(0);
    expect(previewHtmlUrls).toEqual([]);
    expect(iframeUrls).toEqual([]);
    expect(deferredThirdPartyUrls).toEqual([]);

    await embed.getByRole("button", { name: MYTHOS_PREVIEW_LOAD_BUTTON_LABEL }).click();
    await expect(embed.locator("iframe")).toHaveAttribute("title", MYTHOS_PREVIEW_IFRAME_TITLE);
    await expect(embed.locator("iframe")).toHaveAttribute("sandbox", "allow-scripts");
    const frame = page.frameLocator("#mythos-design-preview iframe");
    await expect(frame.getByText("Writing").first()).toBeVisible({ timeout: 90_000 });
    await expect(
      embed.getByRole("link", { name: MYTHOS_PREVIEW_OPEN_FULL_ARIA }),
    ).toHaveAttribute("href", MYTHOS_DESIGN_PREVIEW_PATH);

    await expect.poll(() => previewHtmlUrls.length, { timeout: 30_000 }).toBeGreaterThan(0);

    const vendorReactAfter = previewHtmlUrls.filter((u) =>
      u.includes("/mythos/previews/vendor/react.production.min.js"),
    );
    expect(vendorReactAfter).toEqual([]);

    const beaconInMain = await page.evaluate((beacon) => {
      return performance.getEntriesByType("resource").some((e) => e.name.includes(beacon));
    }, CF_BEACON_SRC);
    expect(beaconInMain).toBe(false);

    const jsdelivrAfter = deferredThirdPartyUrls.filter((u) => u.includes("cdn.jsdelivr.net"));
    expect(jsdelivrAfter).toEqual([]);
  });
});