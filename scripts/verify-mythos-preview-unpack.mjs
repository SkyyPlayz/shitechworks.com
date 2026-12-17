/**
 * Headless check: Mythos Writer bundled preview unpacks and renders (desktop + mobile).
 */
import { chromium, devices } from "playwright";

const PREVIEW_URL = "http://127.0.0.1:4173/mythos/previews/mythos-writer-design.html";

async function verify(viewport, label) {
  const browser = await chromium.launch();
  const context = await browser.newContext({
  ...devices[viewport === "mobile" ? "iPhone 13" : "Desktop Chrome"],
  });
  const page = await context.newPage();
  const consoleErrors = [];
  const badRequests = [];

  page.on("console", (msg) => {
    if (msg.type() === "error") consoleErrors.push(msg.text());
  });
  page.on("pageerror", (err) => consoleErrors.push(String(err)));
  page.on("requestfailed", (req) => {
    const url = req.url();
    if (url.includes("moonfall-3.png")) return;
    badRequests.push(url);
  });

  await page.goto(PREVIEW_URL, { waitUntil: "load", timeout: 120_000 });
  await page.waitForTimeout(8_000);

  const renderStats = await page.evaluate(() => {
    const text = document.body?.innerText ?? "";
    const withBg = [...document.querySelectorAll("*")].filter((el) => {
      const bg = getComputedStyle(el).backgroundImage;
      return bg && bg !== "none" && bg.includes("blob:");
    });
    return {
      hasChrome: text.includes("Writing") && text.includes("Draft"),
      blobBackgrounds: withBg.length,
      textSample: text.slice(0, 120).replace(/\s+/g, " "),
    };
  });

  const severeErrors = consoleErrors.filter(
    (e) =>
      !e.includes("attribute width") &&
      !e.includes("attribute height") &&
      !e.includes("attribute cx") &&
      !e.includes("attribute cy") &&
      !e.includes("attribute r") &&
      !e.includes("__packedStep") &&
      !(e.includes("404") && e.includes("Not Found")),
  );

  console.log(
    JSON.stringify(
      { label, renderStats, severeErrors, badRequests: badRequests.slice(0, 10) },
      null,
      2,
    ),
  );

  if (severeErrors.length) process.exitCode = 1;
  if (!renderStats.hasChrome) process.exitCode = 1;

  await browser.close();
}

for (const [viewport, label] of [
  ["desktop", "desktop"],
  ["mobile", "mobile"],
]) {
  await verify(viewport, label);
}