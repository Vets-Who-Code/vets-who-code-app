import { expect, test } from "@playwright/test";

/** Pages built on wrapper-04 must fit the viewport, so no horizontal scrollbar shows (#1629). */
for (const path of ["/apply", "/mentor", "/join-our-community"]) {
    for (const width of [1280, 1440, 1920]) {
        test(`${path} is not wider than a ${width}px viewport`, async ({ page }) => {
            await page.setViewportSize({ width, height: 900 });
            await page.goto(path);
            await expect(page.getByRole("heading", { level: 1 }).first()).toBeAttached();
            const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
            expect(scrollWidth).toBe(width);
        });
    }
}
