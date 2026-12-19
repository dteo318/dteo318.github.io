import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";
import { createStaticServer } from "./serve-out.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUTPUT_DIR = path.resolve(__dirname, "..", "artifacts", "screenshots");

const CAPTURES = [
  { name: "desktop-light", width: 1440, height: 900, colorScheme: "light", fullPage: true },
  { name: "desktop-dark", width: 1440, height: 900, colorScheme: "dark", fullPage: true },
  { name: "tablet-light", width: 768, height: 1024, colorScheme: "light", fullPage: false },
  { name: "mobile-light", width: 390, height: 844, colorScheme: "light", fullPage: true },
  { name: "mobile-dark", width: 390, height: 844, colorScheme: "dark", fullPage: false },
  { name: "mobile-320", width: 320, height: 568, colorScheme: "light", fullPage: false },
];

async function main() {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });

  const server = createStaticServer();
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const address = server.address();
  const baseUrl = `http://127.0.0.1:${address.port}`;

  const browser = await chromium.launch();
  const issues = [];

  try {
    for (const capture of CAPTURES) {
      const context = await browser.newContext({
        viewport: { width: capture.width, height: capture.height },
        colorScheme: capture.colorScheme,
        reducedMotion: "no-preference",
      });
      const page = await context.newPage();

      page.on("pageerror", (error) => {
        issues.push(`[${capture.name}] pageerror: ${error.message}`);
      });
      page.on("console", (msg) => {
        if (msg.type() === "error") {
          issues.push(`[${capture.name}] console.error: ${msg.text()}`);
        }
      });

      await page.goto(baseUrl, { waitUntil: "networkidle" });
      await page.evaluate(async () => {
        if (document.fonts) {
          await document.fonts.ready;
        }
      });

      if (capture.colorScheme === "dark") {
        await page.evaluate(() => {
          document.documentElement.classList.add("dark");
        });
      }
      await page.waitForTimeout(250);

      const foldPath = path.join(OUTPUT_DIR, `${capture.name}-fold.png`);
      await page.screenshot({ path: foldPath, fullPage: false });
      console.log(`Saved ${path.relative(process.cwd(), foldPath)}`);

      if (capture.fullPage) {
        const fullPath = path.join(OUTPUT_DIR, `${capture.name}-full.png`);
        await page.screenshot({ path: fullPath, fullPage: true });
        console.log(`Saved ${path.relative(process.cwd(), fullPath)}`);
      }

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth + 1,
      );
      if (overflow) {
        issues.push(`[${capture.name}] horizontal overflow detected`);
      }

      await context.close();
    }
  } finally {
    await browser.close();
    await new Promise((resolve) => server.close(resolve));
  }

  if (issues.length > 0) {
    console.warn("Capture warnings:\n" + issues.map((item) => `  - ${item}`).join("\n"));
  } else {
    console.log("All screenshots captured cleanly with no errors or overflow.");
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
