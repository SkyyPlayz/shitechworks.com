import { expect, test } from "@playwright/test";
import { QUESTING_MISSION_LINE } from "../lib/site";

const FORBIDDEN = [/Thumbtack/i, /escrow/i, /Tanner/i];

test.describe("Questing overview", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/questing/");
    const reject = page.getByRole("button", { name: "Reject" });
    if (await reject.isVisible().catch(() => false)) {
      await reject.click();
    }
  });

  test("renders mission line exactly", async ({ page }) => {
    const mission = page.locator("#questing-title").locator("..").locator(".questing-overview-mission");
    await expect(mission).toContainText(QUESTING_MISSION_LINE);
  });

  test("has Planned labels and forbids banned terms", async ({ page }) => {
    const body = await page.locator("main").innerText();
    for (const pattern of FORBIDDEN) {
      expect(body, `forbidden ${pattern}`).not.toMatch(pattern);
    }
    await expect(page.getByText("Planned", { exact: true }).first()).toBeVisible();
    expect(await page.getByText("Planned", { exact: true }).count()).toBeGreaterThan(3);
  });

  test("long-term dream section renders under Why I'm building", async ({ page }) => {
    await expect(page.getByRole("heading", { name: /Why I.*building Questing/ })).toBeVisible();
    await expect(page.getByText("The long-term dream", { exact: true })).toBeVisible();
    await expect(
      page.getByText(/What if you.*re on vacation solo, you get mugged/),
    ).toBeVisible();
    await expect(page.getByText("Questing starts in Lincoln County, WY.", { exact: true })).toBeVisible();
    const roadmap = page.locator("#roadmap");
    await expect(roadmap).not.toContainText("vacation solo");
    await expect(roadmap).not.toContainText("where the whim takes you");
  });

  test("jobs heat map planned section with concept caption", async ({ page }) => {
    await expect(page.locator("#jobs-heat-map")).toBeVisible();
    await expect(page.locator("#heat-map-heading")).toContainText("Planned: the jobs heat map");
    await expect(
      page.getByText(/heat map that shows where the most jobs are/),
    ).toBeVisible();
    await expect(page.getByText("Concept image", { exact: true })).toBeVisible();
    await expect(page.getByRole("img", { name: "Concept illustration of a jobs heat map" })).toBeVisible();
    const roadmap = page.locator("#roadmap");
    await expect(roadmap).not.toContainText("jobs heat map");
    await expect(roadmap).not.toContainText("heat map that shows");
  });

  test("consent banner unchanged", async ({ page, context }) => {
    await context.clearCookies();
    await page.goto("/questing/");
    await page.evaluate(() => localStorage.removeItem("site-consent"));
    await page.reload();
    await expect(page.getByRole("dialog", { name: "Analytics choice" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Accept" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Reject" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Cookie settings" })).toBeVisible();
  });
});