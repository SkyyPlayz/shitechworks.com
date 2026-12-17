import { defineConfig, devices } from "@playwright/test";
import { CF_BEACON_TOKEN } from "./lib/consent";

if (!process.env.NEXT_PUBLIC_CF_BEACON_TOKEN && CF_BEACON_TOKEN) {
  process.env.NEXT_PUBLIC_CF_BEACON_TOKEN = CF_BEACON_TOKEN;
}

const PORT = 4173;
const baseURL = `http://127.0.0.1:${PORT}`;

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: process.env.CI ? "github" : "list",
  use: {
    baseURL,
    trace: "on-first-retry",
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], viewport: { width: 1280, height: 800 } } },
    { name: "mobile", use: { ...devices["Pixel 5"], viewport: { width: 390, height: 844 } } },
  ],
  webServer: {
    command: `npx --yes serve@14 out -l ${PORT}`,
    url: baseURL,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
});