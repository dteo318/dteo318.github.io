import { expect, test } from "@playwright/test";

test("visitors can explore each DashOS contribution with the keyboard", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Explore the work" }).click();
  await expect(page).toHaveURL(/#work$/);

  const stages = [
    ["Evaluate", "See what your website could look like", "Playwright"],
    ["Customize", "Make the site feel like yours", "drift"],
    ["Purchase", "Buy without a sales call", "sales-led"],
    ["Onboard", "Get set up at your own pace", "configuration"],
    ["Discover", "Find the right starting point", "eligibility"],
  ];

  for (const [label, heading, detail] of stages) {
    const button = page.getByRole("button", { name: label, exact: true });
    await button.focus();
    await page.keyboard.press("Enter");
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(page.getByRole("heading", { name: heading })).toBeVisible();
    await page.getByText("Under the hood").click();
    await expect(page.locator(".stage-copy details")).toContainText(detail);
  }
});

test("Miso responds without animation when reduced motion is enabled", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.getByRole("button", { name: "Say hi to Miso" }).press("Enter");
  await expect(page.getByText("Awoo!")).toBeVisible();
  await expect(page.locator(".miso-image")).toHaveCSS("animation-name", "none");
});

test("the fictional merchant can try the demos from discovery to onboarding", async ({ page }) => {
  await page.goto("/#work");
  await page.getByLabel("What’s your goal?").selectOption("Repeat visits");
  await expect(page.getByText("Loyalty program and guest profiles")).toBeVisible();
  await page.getByRole("button", { name: "Evaluate", exact: true }).click();
  await page.getByRole("button", { name: "Next chapter" }).click();
  await expect(page.getByText("From our kitchen")).toBeVisible();
  await page.getByRole("button", { name: "Customize", exact: true }).click();
  await page.getByLabel("Click the headline to edit").fill("Meet me for dinner");
  await page.getByRole("button", { name: "Clay", exact: true }).click();
  await expect(page.getByLabel("Click the headline to edit")).toHaveValue("Meet me for dinner");
  await expect(page.locator(".bistro-preview")).toHaveAttribute("data-style", "Clay");
  await page.getByRole("button", { name: "Purchase", exact: true }).click();
  await page.getByLabel("Choose a sample plan").selectOption("Website + app");
  await page.getByRole("button", { name: "Confirm demo purchase" }).click();
  await expect(page.getByText("Website + app selected.", { exact: false })).toBeVisible();
  await page.getByRole("button", { name: "Onboard", exact: true }).click();
  for (const item of await page.getByRole("checkbox").all()) await item.check();
  await expect(page.getByText("Ready to launch your example site.")).toBeVisible();
});

test("snow mode, postcards, and Burger Towers are playable", async ({ page }) => {
  await page.goto("/");
  const snow = page.getByRole("button", { name: "Snow mode" });
  await snow.click();
  await expect(snow).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator(".miso-image img")).toHaveAttribute("src", "/miso-winter.webp");
  await expect(page.locator(".miso-image img")).toHaveJSProperty("complete", true);
  await expect(page.locator(".miso-image img")).not.toHaveJSProperty("naturalWidth", 0);
  await snow.click();
  await expect(snow).toHaveAttribute("aria-pressed", "false");

  await page.getByRole("button", { name: "Next city" }).click();
  await page.getByRole("button", { name: /Singapore.*Flip postcard/ }).press("Enter");
  await expect(page.getByText("I went to high school and served in the military in Singapore.")).toBeVisible();

  const drop = page.getByRole("button", { name: "Drop layer" });
  const position = page.getByRole("slider", { name: "Ingredient position" });
  for (let layer = 0; layer < 5; layer++) {
    await position.fill("50");
    await drop.click();
  }
  await expect(page.getByText("Order up! Your burger is complete.")).toBeVisible();
  await page.getByRole("button", { name: "Play again" }).click();
  await expect(page.getByText(/0 of 5 stacked/)).toBeVisible();
});
