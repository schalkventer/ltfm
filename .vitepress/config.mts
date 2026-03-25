import { defineConfig } from "vitepress";
import { withDynamicSidebar } from "vitepress-dynamic-sidebar";

const IGNORE_FOLDERS = [
  ".git",
  ".vitepress",
  "node_modules",
  ".idea",
  ".vscode",
  "dist",
  "build",
  "coverage",
];

export default defineConfig(
  withDynamicSidebar({
    title: "LFTM",
    srcDir: ["./apps", "./packages"],
    cleanUrls: true,
    ignore: IGNORE_FOLDERS,
  }),
);
