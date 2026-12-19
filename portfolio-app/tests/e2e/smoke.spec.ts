import { expect, test } from "@playwright/test";

const VIEWPORTS = [
  { name: "mobile-320", width: 320, height: 568 },
  { name: "mobile-390", width: 390, height: 844 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "desktop-1440", width: 1440, height: 900 },
];

test("loads cleanly without console errors, page errors, or broken local assets", async ({
  page,
  baseURL,
}) => {
  const consoleErrors: string[] = [];
  const pageErrors: string[] = [];
  const failedRequests: string[] = [];

  page.on("console", (msg) => {
    if (msg.type() === "error") {
      consoleErrors.push(msg.text());
    }
  });
  page.on("pageerror", (error) => {
    pageErrors.push(error.message);
  });
  page.on("response", (response) => {
    if (baseURL && response.url().startsWith(baseURL) && response.status() >= 400) {
      failedRequests.push(`${response.status()} ${response.url()}`);
    }
  });

  await page.goto("/", { waitUntil: "networkidle" });

  await expect(page.locator("main")).toBeVisible();
  await expect(page.locator("h1").first()).toBeVisible();

  const resumeResponse = await page.request.get("/resume.pdf");
  expect(resumeResponse.status(), "public/resume.pdf should be served").toBe(200);

  expect(consoleErrors, "unexpected console errors").toEqual([]);
  expect(pageErrors, "unexpected page errors").toEqual([]);
  expect(failedRequests, "failed same-origin requests").toEqual([]);
});

test("has no horizontal overflow across responsive viewports", async ({ page }) => {
  for (const vp of VIEWPORTS) {
    await page.setViewportSize({ width: vp.width, height: vp.height });
    await page.goto("/", { waitUntil: "networkidle" });

    const { scrollWidth, innerWidth } = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
    }));

    expect(
      scrollWidth,
      `horizontal overflow at ${vp.name} (${vp.width}px): scrollWidth=${scrollWidth}`,
    ).toBeLessThanOrEqual(innerWidth + 1);
  }
});

test("renders cleanly with reduced motion enabled", async ({ browser }) => {
  const context = await browser.newContext({
    viewport: { width: 1280, height: 800 },
    reducedMotion: "reduce",
  });
  const page = await context.newPage();
  await page.goto("/", { waitUntil: "networkidle" });

  await expect(page.locator("nav")).toBeVisible();
  await expect(page.locator("h1").first()).toBeVisible();

  await context.close();
});
