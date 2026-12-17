import type { Viewport } from "next";
import { QUESTING_OVERVIEW_USE_CREAM_THEME } from "@/lib/site";

export const viewport: Viewport = QUESTING_OVERVIEW_USE_CREAM_THEME
  ? { themeColor: "#f5f0e6", colorScheme: "light" }
  : { themeColor: "#0b0d12", colorScheme: "dark" };

export default function QuestingLayout({ children }: { children: React.ReactNode }) {
  return children;
}