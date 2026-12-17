import { expect, test } from "@playwright/test";
import {
  QUESTING_COPY_FEES_EXACT,
  QUESTING_MISSION_LINE,
  QUESTING_MISSION_SUBLINE,
} from "../lib/site";
import { QUESTING_HEAT_MAP_DISCLAIMER } from "../lib/questing-overview-content";

const FORBIDDEN = [/Thumbtack/i, /escrow/i, /Tanner/i];

test.describe("Questing overview", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/questing/");
    const reject = page.getByRole("button", { name: "Reject" });
    if (await reject.isVisible().catch(() => false)) {
      await reject.click();
    }
  });

  test("renders mission lines exactly", async ({ page }) => {
    const mission = page.locator(".questing-overview-mission");
    await expect(mission).toContainText(QUESTING_MISSION_LINE);
    await expect(mission).toContainText(QUESTING_MISSION_SUBLINE);
  });

  test("has Planned labels and forbids banned terms", async ({ page }) => {
    const body = await page.locator("main").innerText();
    for (const pattern of FORBIDDEN) {
      expect(body, `forbidden ${pattern}`).not.toMatch(pattern);
    }
    await expect(page.getByText("Planned", { exact: true }).first()).toBeVisible();
    expect(await page.getByText("Planned", { exact: true }).count()).toBeGreaterThan(5);
  });

  test("interactive app preview is first body section", async ({ page }) => {
    const firstPanel = page.locator(".questing-overview-body > section").first();
    await expect(firstPanel).toHaveAttribute("id", "app-preview");
    await expect(page.getByRole("heading", { name: "Interactive app preview" })).toBeVisible();
    await expect(page.getByText(/No working app features are shown yet/)).toBeVisible();
  });

  test("marketplace and barter planned section near other future plans", async ({ page }) => {
    await expect(page.locator("#problems + #why-building")).toBeVisible();
    await expect(page.locator("#trust + #marketplace-barter")).toBeVisible();
    await expect(page.locator("#marketplace-barter + #social-planned")).toBeVisible();
    await expect(page.getByRole("heading", { name: "Marketplace and barter" })).toBeVisible();
    await expect(page.getByText(/Pay for work with goods or services, not just cash/)).toBeVisible();
    await expect(page.getByText(/deli meal for a job/)).toBeVisible();
    const body = await page.locator("main").innerText();
    expect(body).not.toMatch(/tax-free/i);
    expect(body).not.toMatch(/legal everywhere/i);
  });

  test("long-term dream section renders under Why I'm building", async ({ page }) => {
    await expect(page.getByRole("heading", { name: /Why I.*building Questing/ })).toBeVisible();
    await expect(page.getByText("The long-term dream", { exact: true })).toBeVisible();
    await expect(
      page.getByText(/traveling alone, get robbed, and have no money left/),
    ).toBeVisible();
    await expect(
      page.getByText(/freedom to go almost anywhere!/),
    ).toBeVisible();
    await expect(page.locator("#why-building")).toContainText(QUESTING_HEAT_MAP_DISCLAIMER);
    await expect(page.getByText("Questing starts in Lincoln County, WY.", { exact: true })).toBeVisible();
    const roadmap = page.locator("#roadmap");
    await expect(roadmap).not.toContainText("traveling alone");
    await expect(roadmap).not.toContainText("where the whim takes you");
  });

  test("jobs heat map planned section with disclaimer and concept caption", async ({ page }) => {
    await expect(page.locator("#jobs-heat-map")).toBeVisible();
    await expect(page.locator("#heat-map-heading")).toContainText("Planned: the jobs heat map");
    await expect(
      page.getByText(/heat map that shows where the most jobs are/),
    ).toBeVisible();
    await expect(page.locator("#jobs-heat-map").getByText(QUESTING_HEAT_MAP_DISCLAIMER)).toBeVisible();
    await expect(page.getByText("Concept image", { exact: true })).toBeVisible();
    await expect(
      page.getByRole("img", { name: "Concept illustration of a local jobs heat map" }),
    ).toBeVisible();
    const main = await page.locator("main").innerText();
    expect(main).not.toMatch(/across the world/i);
    const roadmap = page.locator("#roadmap");
    await expect(roadmap).not.toContainText("jobs heat map");
    await expect(roadmap).not.toContainText("heat map that shows");
  });

  test("claiming, chat, fees, and planned social sections", async ({ page }) => {
    await expect(
      page.getByText(/Local workers see open jobs on a map and apply\./),
    ).toBeVisible();
    await expect(
      page.locator("#how-it-works").getByText(/first-come, first-served jobs when the worker is very close/),
    ).toBeVisible();
    await expect(
      page.locator("#how-it-works").getByText(/Job chats are not private from admins/),
    ).toBeVisible();
    await expect(page.getByText(QUESTING_COPY_FEES_EXACT)).toBeVisible();
    await expect(page.getByRole("heading", { name: "Social" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Discovery feed" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Long-term vision preview" })).toBeVisible();
  });

  test("update log button hidden when URL is null", async ({ page }) => {
    await expect(page.getByRole("link", { name: "Update log" })).toHaveCount(0);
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