import { expect, test } from "@playwright/test";
import {
  QUESTING_COPY_FEES_EXACT,
  QUESTING_MISSION_LINE,
  QUESTING_MISSION_SUBLINE,
} from "../lib/site";
import {
  QUESTING_HEAT_MAP_DISCLAIMER,
  QUESTING_PHASE1_PARTNERSHIPS_BULLETS,
  QUESTING_PHASE1_PARTNERSHIPS_INTRO,
} from "../lib/questing-overview-content";
import {
  QUESTING_PREVIEW_END_GOAL_IFRAME_TITLE,
  QUESTING_PREVIEW_END_GOAL_MAP_NOTE,
  QUESTING_PREVIEW_END_GOAL_PATH,
  QUESTING_PREVIEW_LOAD_BUTTON_LABEL,
  QUESTING_PREVIEW_OPEN_FULL_ARIA_END_GOAL,
  QUESTING_PREVIEW_OPEN_FULL_ARIA_PHASE1,
  QUESTING_PREVIEW_OPEN_FULL_LABEL,
  QUESTING_PREVIEW_PHASE1_IFRAME_TITLE,
  QUESTING_PREVIEW_PHASE1_PATH,
  QUESTING_PREVIEW_PLACEHOLDER_LEDE,
  QUESTING_PREVIEW_WIP_LABEL,
} from "../lib/questing-preview-embed";

/** Phase 1 / end-goal home headers use local time for morning / afternoon / evening. */
const QUESTING_PREVIEW_ROWAN_GREETING = /Good (morning|afternoon|evening), Rowan/;

const DEFERRED_THIRD_PARTY_HOSTS = [
  "cdn.jsdelivr.net",
  "unpkg.com",
  "basemaps.cartocdn.com",
  "images.unsplash.com",
  "fonts.gstatic.com",
] as const;

const FORBIDDEN = [/Thumbtack/i, /escrow/i, /Tanner/i];
const EMPLOYMENT_WORDING_FORBIDDEN = [/\bemploy\b/i, /\bemployee\b/i, /hire as staff/i];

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

  test("has phase badges and forbids banned terms", async ({ page }) => {
    const body = await page.locator("main").innerText();
    for (const pattern of FORBIDDEN) {
      expect(body, `forbidden ${pattern}`).not.toMatch(pattern);
    }
    await expect(page.locator(".questing-phase-badge").first()).toBeVisible();
    expect(await page.locator(".questing-phase-badge").count()).toBeGreaterThan(8);
    await expect(page.getByText("Beyond", { exact: true }).first()).toBeVisible();
    await expect(page.getByText("Phase 1", { exact: true }).first()).toBeVisible();
    const main = await page.locator("main").innerText();
    expect(main).not.toMatch(/\bPlanned\b/);
  });

  test("questing design preview static HTML is served", async ({ request }) => {
    for (const path of [QUESTING_PREVIEW_PHASE1_PATH, QUESTING_PREVIEW_END_GOAL_PATH]) {
      const res = await request.get(path);
      expect(res.status(), path).toBe(200);
    }
  });

  test("design previews are click-to-load and defer third-party until activation", async ({
    page,
  }) => {
    const deferredThirdPartyUrls: string[] = [];
    const jsdelivrUrls: string[] = [];
    const unpkgUrls: string[] = [];
    const previewHtmlUrls: string[] = [];
    const vendorReactUrls: string[] = [];

    page.on("request", (req) => {
      const url = req.url();
      if (DEFERRED_THIRD_PARTY_HOSTS.some((host) => url.includes(host))) {
        deferredThirdPartyUrls.push(url);
      }
      if (url.includes("cdn.jsdelivr.net")) {
        jsdelivrUrls.push(url);
      }
      if (url.includes("unpkg.com")) {
        unpkgUrls.push(url);
      }
      if (url.includes("/questing/previews/vendor/react.production.min.js")) {
        vendorReactUrls.push(url);
      }
      if (
        url.includes(QUESTING_PREVIEW_PHASE1_PATH) ||
        url.includes(QUESTING_PREVIEW_END_GOAL_PATH)
      ) {
        previewHtmlUrls.push(url);
      }
    });

    const phase1Embed = page.locator("#app-preview");
    const visionEmbed = page.locator("#vision-preview");

    await expect(phase1Embed.getByText(QUESTING_PREVIEW_WIP_LABEL, { exact: true })).toBeVisible();
    await expect(phase1Embed.getByText(QUESTING_PREVIEW_PLACEHOLDER_LEDE)).toBeVisible();
    await expect(phase1Embed.locator("iframe")).toHaveCount(0);
    await expect(visionEmbed.locator("iframe")).toHaveCount(0);
    await expect(phase1Embed.getByRole("link", { name: QUESTING_PREVIEW_OPEN_FULL_LABEL })).toHaveCount(
      0,
    );
    await expect(visionEmbed.getByRole("link", { name: QUESTING_PREVIEW_OPEN_FULL_LABEL })).toHaveCount(
      0,
    );
    expect(previewHtmlUrls).toEqual([]);
    expect(deferredThirdPartyUrls).toEqual([]);
    expect(jsdelivrUrls).toEqual([]);
    expect(unpkgUrls).toEqual([]);

    await phase1Embed.getByRole("button", { name: QUESTING_PREVIEW_LOAD_BUTTON_LABEL }).click();
    await expect(phase1Embed.locator("iframe")).toHaveAttribute(
      "title",
      QUESTING_PREVIEW_PHASE1_IFRAME_TITLE,
    );
    await expect(visionEmbed.locator("iframe")).toHaveCount(0);
    expect(previewHtmlUrls.some((u) => u.includes("phase1.html"))).toBe(true);
    expect(deferredThirdPartyUrls).toEqual([]);
    await expect(
      phase1Embed.getByRole("link", { name: QUESTING_PREVIEW_OPEN_FULL_ARIA_PHASE1 }),
    ).toHaveAttribute("href", QUESTING_PREVIEW_PHASE1_PATH);
    await expect(visionEmbed.getByRole("link", { name: QUESTING_PREVIEW_OPEN_FULL_LABEL })).toHaveCount(
      0,
    );
    const phase1Frame = page.frameLocator("#app-preview iframe");
    await expect(phase1Frame.getByText(/Error unpacking/i)).toHaveCount(0);
    await expect(phase1Frame.locator("#__bundler_err")).toHaveCount(0);
    await expect(phase1Frame.getByText(QUESTING_PREVIEW_ROWAN_GREETING)).toBeVisible({
      timeout: 90_000,
    });
    const phase1UsesReact = await phase1Frame
      .locator("html")
      .evaluate(() => typeof window.React === "object");
    expect(vendorReactUrls.length > 0 || phase1UsesReact).toBe(true);
    expect(jsdelivrUrls).toEqual([]);
    expect(unpkgUrls).toEqual([]);

    await expect(visionEmbed.getByText(QUESTING_PREVIEW_END_GOAL_MAP_NOTE)).toBeVisible();
    expect(previewHtmlUrls.some((u) => u.includes("end-goal.html"))).toBe(false);
    deferredThirdPartyUrls.length = 0;
    await visionEmbed.getByRole("button", { name: QUESTING_PREVIEW_LOAD_BUTTON_LABEL }).click();
    await expect(visionEmbed.locator("iframe")).toHaveAttribute(
      "title",
      QUESTING_PREVIEW_END_GOAL_IFRAME_TITLE,
    );
    await expect(
      visionEmbed.getByRole("link", { name: QUESTING_PREVIEW_OPEN_FULL_ARIA_END_GOAL }),
    ).toHaveAttribute("href", QUESTING_PREVIEW_END_GOAL_PATH);

    const endGoalFrame = page.frameLocator("#vision-preview iframe");
    await expect(endGoalFrame.getByText(/Error unpacking/i)).toHaveCount(0);
    await expect(endGoalFrame.locator("#__bundler_err")).toHaveCount(0);
    await expect(endGoalFrame.getByText(QUESTING_PREVIEW_ROWAN_GREETING)).toBeVisible({
      timeout: 90_000,
    });
    const endGoalUsesReact = await endGoalFrame
      .locator("html")
      .evaluate(() => typeof window.React === "object");
    expect(jsdelivrUrls).toEqual([]);
    expect(unpkgUrls).toEqual([]);
    expect(vendorReactUrls.length > 0 || endGoalUsesReact).toBe(true);
  });

  test("phase sections appear in order", async ({ page }) => {
    const phases = page.locator(".questing-overview-phase");
    await expect(phases).toHaveCount(4);
    await expect(phases.nth(0)).toHaveAttribute("id", "phase-1");
    await expect(phases.nth(1)).toHaveAttribute("id", "phase-2");
    await expect(phases.nth(2)).toHaveAttribute("id", "phase-3");
    await expect(phases.nth(3)).toHaveAttribute("id", "beyond");
    await expect(page.getByRole("heading", { name: "Phase 1", exact: true })).toBeVisible();
    await expect(page.locator("#phase-1 #app-preview")).toBeVisible();
  });

  test("phase 1 partnership copy passes wording guidelines", () => {
    expect(QUESTING_PHASE1_PARTNERSHIPS_BULLETS).toHaveLength(6);
    const text = [QUESTING_PHASE1_PARTNERSHIPS_INTRO, ...QUESTING_PHASE1_PARTNERSHIPS_BULLETS].join(
      "\n",
    );
    for (const pattern of EMPLOYMENT_WORDING_FORBIDDEN) {
      expect(text, `forbidden ${pattern}`).not.toMatch(pattern);
    }
  });

  test("phase 1 partnerships and beyond Ranger features", async ({ page }) => {
    const phase1 = page.locator("#phase-1");
    await expect(phase1.getByRole("heading", { name: "Build lasting partnerships" })).toBeVisible();
    await expect(phase1.locator("#trust + #build-lasting-partnerships")).toBeVisible();
    await expect(phase1.locator("#build-lasting-partnerships + #phase-1-launch-list")).toBeVisible();
    await expect(phase1.getByText(/tap Pass every time/)).toBeVisible();
    await expect(phase1.getByText(/Hire again/)).toBeVisible();
    await expect(phase1.locator(".questing-phase-badge-1").first()).toBeVisible();

    const beyond = page.locator("#beyond");
    await expect(beyond.getByRole("heading", { name: "Picking the right worker" })).toBeVisible();
    await expect(beyond.getByRole("heading", { name: "Profile work graph" })).toBeVisible();
    await expect(beyond.locator("#marketplace-barter + #picking-right-worker")).toBeVisible();
    await expect(beyond.getByRole("img", { name: "Concept illustration of a profile work graph" })).toBeVisible();
    await expect(beyond).not.toContainText("Build lasting partnerships");

    const body = await page.locator("main").innerText();
    expect(body).not.toMatch(/\bemploy\b/i);
    expect(body).not.toMatch(/\bemployee\b/i);
    expect(body).not.toMatch(/hire as staff/i);
  });

  test("marketplace and barter lives in Beyond", async ({ page }) => {
    await expect(page.locator("#beyond #marketplace-barter")).toBeVisible();
    await expect(page.locator("#phase-1 #marketplace-barter")).toHaveCount(0);
    await expect(page.getByText(/Pay for work with goods or services, not just cash/)).toBeVisible();
  });

  test("long-term dream is in Beyond not Why I'm building", async ({ page }) => {
    await expect(page.getByRole("heading", { name: /Why I.*building Questing/ })).toBeVisible();
    await expect(page.locator("#why-building")).not.toContainText("traveling alone");
    await expect(page.locator("#long-term-dream")).toContainText("traveling alone, get robbed");
    await expect(page.locator("#long-term-dream")).toContainText(/freedom to go almost anywhere!/);
    await expect(page.locator("#long-term-dream")).toContainText(QUESTING_HEAT_MAP_DISCLAIMER);
  });

  test("jobs heat map in Beyond with disclaimer", async ({ page }) => {
    await expect(page.locator("#beyond #jobs-heat-map")).toBeVisible();
    await expect(page.locator("#heat-map-heading")).toContainText("The jobs heat map");
    await expect(page.locator("#jobs-heat-map").getByText(QUESTING_HEAT_MAP_DISCLAIMER)).toBeVisible();
    await expect(page.locator("#jobs-heat-map").getByText("Concept image", { exact: true })).toBeVisible();
    const main = await page.locator("main").innerText();
    expect(main).not.toMatch(/across the world/i);
  });

  test("phase badges on trust features", async ({ page }) => {
    await expect(page.locator("#trust").getByText(/coming in phase 1/)).toBeVisible();
    await expect(page.locator("#trust").getByText("Beyond", { exact: true })).toBeVisible();
    await expect(page.locator("#phase-3")).toContainText("In-app banking.");
  });

  test("phase 2 and 3 show approved roadmap bullets only", async ({ page }) => {
    await expect(page.locator("#phase-2")).toContainText("Community events and community project posts.");
    await expect(page.locator("#phase-3")).toContainText("Business accounts.");
    await expect(page.locator("#phase-3")).toContainText("In-app banking.");
    await expect(page.locator("#phase-3")).not.toContainText("Marketplace and barter");
  });

  test("claiming, chat, fees, and beyond social sections", async ({ page }) => {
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
    await expect(page.locator("#beyond").getByRole("heading", { name: "Social" })).toBeVisible();
    await expect(page.locator("#beyond").getByRole("heading", { name: "Discovery feed" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Long-term vision preview" })).toBeVisible();
  });

  test("update log button hidden when URL is null", async ({ page }) => {
    await expect(page.getByRole("link", { name: "Update log" })).toHaveCount(0);
  });

  test("questing preview phone frame is visible inline on desktop", async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "desktop", "desktop viewport");

    const shell = page.locator("#app-preview .questing-preview-device");
    await expect(shell).toBeVisible();
    const chrome = await shell.evaluate((el) => {
      const style = getComputedStyle(el);
      const before = getComputedStyle(el, "::before");
      return {
        borderRadius: style.borderRadius,
        backgroundImage: style.backgroundImage,
        notchContent: before.content,
      };
    });
    expect(parseFloat(chrome.borderRadius)).toBeGreaterThan(20);
    expect(chrome.backgroundImage).not.toBe("none");
    expect(chrome.notchContent).not.toBe("none");
  });

  test("questing preview phone frame is visible inline on phone viewport", async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "mobile", "mobile viewport");

    for (const id of ["#app-preview", "#vision-preview"]) {
      const shell = page.locator(`${id} .questing-preview-device`);
      await expect(shell).toBeVisible();
      const chrome = await shell.evaluate((el) => {
        const style = getComputedStyle(el);
        const before = getComputedStyle(el, "::before");
        return {
          borderRadius: style.borderRadius,
          backgroundImage: style.backgroundImage,
          notchContent: before.content,
          width: parseFloat(style.width),
          paddingLeft: parseFloat(style.paddingLeft),
        };
      });
      expect(chrome.borderRadius).not.toBe("0px");
      expect(chrome.backgroundImage).not.toBe("none");
      expect(chrome.notchContent).not.toBe("none");
      expect(chrome.paddingLeft).toBeGreaterThan(0);
      const viewport = page.viewportSize();
      expect(viewport).not.toBeNull();
      expect(chrome.width).toBeLessThanOrEqual(viewport!.width + 1);
    }
  });

  test("questing full screen preview has no site phone frame", async ({ page }) => {
    await page.goto(QUESTING_PREVIEW_PHASE1_PATH);
    await expect(page.locator(".questing-preview-device")).toHaveCount(0);
    await expect(page.locator(".questing-overview-body")).toHaveCount(0);
  });

  test("phase 1 map pinch zoom steps mapZ in embed", async ({ page, browserName }, testInfo) => {
    test.skip(testInfo.project.name !== "mobile", "touch emulation");
    test.skip(browserName !== "chromium", "CDP pinch simulation");

    await page.locator("#app-preview").getByRole("button", { name: QUESTING_PREVIEW_LOAD_BUTTON_LABEL }).click();
    const frame = page.frameLocator("#app-preview iframe");
    await expect(frame.getByText(QUESTING_PREVIEW_ROWAN_GREETING)).toBeVisible({ timeout: 90_000 });

    const mapTab = frame.getByRole("button", { name: /^Map$/ });
    if (await mapTab.isVisible().catch(() => false)) {
      await mapTab.click();
    }

    const map = frame.locator('[data-qmap="1"]');
    await expect(map).toBeVisible({ timeout: 30_000 });

    const innerSvg = map.locator("svg").first();
    const beforeW = await innerSvg.evaluate((svg) => svg.getBoundingClientRect().width);

    const box = await map.boundingBox();
    expect(box).not.toBeNull();
    const cx = box!.x + box!.width / 2;
    const cy = box!.y + box!.height / 2;
    const cdp = await page.context().newCDPSession(page);
    const touchPair = (spread: number) => [
      { x: cx - spread, y: cy },
      { x: cx + spread, y: cy },
    ];
    await cdp.send("Input.dispatchTouchEvent", {
      type: "touchStart",
      touchPoints: touchPair(48),
    });
    await cdp.send("Input.dispatchTouchEvent", {
      type: "touchMove",
      touchPoints: touchPair(140),
    });
    await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });

    await expect
      .poll(async () => innerSvg.evaluate((svg) => svg.getBoundingClientRect().width), {
        timeout: 8_000,
      })
      .toBeGreaterThan(beforeW + 8);
  });

  test("phase 1 filters offline maps download in embed", async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "mobile", "phone viewport");

    await page.locator("#app-preview").getByRole("button", { name: QUESTING_PREVIEW_LOAD_BUTTON_LABEL }).click();
    const frame = page.frameLocator("#app-preview iframe");
    await expect(frame.getByText(QUESTING_PREVIEW_ROWAN_GREETING)).toBeVisible({ timeout: 90_000 });

    const mapTab = frame.getByRole("button", { name: /^Map$/ });
    if (await mapTab.isVisible().catch(() => false)) {
      await mapTab.click();
    }

    await frame.getByRole("button", { name: /^Filters/ }).click();
    await expect(frame.getByRole("dialog", { name: "Filters" })).toBeVisible();
    await expect(frame.getByText("Offline maps", { exact: true })).toBeVisible();
    await frame
      .getByRole("button", { name: "Download this area for offline use" })
      .click();
    await expect(frame.getByRole("dialog", { name: "Download this area" })).toBeVisible();
  });

  test("phase 1 preview loads on wide desktop viewport", async ({ page, browserName }, testInfo) => {
    test.skip(testInfo.project.name !== "desktop", "desktop");
    test.skip(browserName !== "chromium");
    await page.setViewportSize({ width: 1440, height: 900 });

    await page.locator("#app-preview").getByRole("button", { name: QUESTING_PREVIEW_LOAD_BUTTON_LABEL }).click();
    const frame = page.frameLocator("#app-preview iframe");
    await expect(frame.getByText(QUESTING_PREVIEW_ROWAN_GREETING)).toBeVisible({ timeout: 90_000 });
    await expect(page.locator("#app-preview .questing-preview-device")).toBeVisible();
  });

  test("phase 1 map one-finger pan works in embed", async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "mobile", "touch emulation");

    await page.locator("#app-preview").getByRole("button", { name: QUESTING_PREVIEW_LOAD_BUTTON_LABEL }).click();
    const frame = page.frameLocator("#app-preview iframe");
    await expect(frame.getByText(QUESTING_PREVIEW_ROWAN_GREETING)).toBeVisible({ timeout: 90_000 });

    const mapTab = frame.getByRole("button", { name: /^Map$/ });
    if (await mapTab.isVisible().catch(() => false)) {
      await mapTab.click();
    }

    const map = frame.locator('[data-qmap="1"]');
    await expect(map).toBeVisible({ timeout: 30_000 });

    const scrollBefore = await map.evaluate((el) => ({
      left: el.scrollLeft,
      top: el.scrollTop,
    }));

    const box = await map.boundingBox();
    expect(box).not.toBeNull();
    const startX = box!.x + box!.width * 0.55;
    const startY = box!.y + box!.height * 0.45;
    const endX = startX - 140;
    const endY = startY - 60;
    await page.mouse.move(startX, startY);
    await page.mouse.down();
    await page.mouse.move(endX, endY, { steps: 12 });
    await page.mouse.up();

    await expect
      .poll(
        async () =>
          map.evaluate((el, before) => {
            const dx = Math.abs(el.scrollLeft - before.left);
            const dy = Math.abs(el.scrollTop - before.top);
            return dx + dy;
          }, scrollBefore),
        { timeout: 5_000 },
      )
      .toBeGreaterThan(8);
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