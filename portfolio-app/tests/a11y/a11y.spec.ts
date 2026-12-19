import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

for (const mode of ["light", "dark"] as const) {
  test(`has no serious or critical axe violations in ${mode} mode`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: mode });
    await page.goto("/", { waitUntil: "networkidle" });

    if (mode === "dark") {
      await page.evaluate(() => {
        document.documentElement.classList.add("dark");
      });
    }

    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();

    const blockingViolations = results.violations.filter(
      (violation) => violation.impact === "serious" || violation.impact === "critical",
    );

    const summary = blockingViolations
      .map(
        (v) =>
          `${v.impact?.toUpperCase()} [${v.id}] ${v.help} (${v.nodes.length} node${v.nodes.length === 1 ? "" : "s"})`,
      )
      .join("\n");

    expect(blockingViolations, summary || "no blocking axe violations").toEqual([]);
  });
}
