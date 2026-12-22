// Run with the local development or preview URL and an installed Playwright.
import assert from "node:assert/strict";
import { chapters } from "../src/anatomy/library.js";
const { chromium } = await import(
  process.env.PLAYWRIGHT_MODULE || "playwright"
);
const base = new URL(process.argv[2] || "http://localhost:5173/");
assert.ok(["localhost", "127.0.0.1"].includes(base.hostname));
const browser = await chromium.launch({
  channel: process.env.CHROME_CHANNEL,
  args: ["--enable-unsafe-swiftshader"],
});
try {
  for (const width of [1366, 768, 390, 320]) {
    const page = await browser.newPage({
      viewport: { width, height: 850 },
      hasTouch: width < 800,
    });
    const errors = [];
    page.on("console", (m) => {
      if (/shader error|VALIDATE_STATUS|GL_INVALID_OPERATION/i.test(m.text()))
        errors.push(m.text());
    });
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("response", (r) => {
      if (r.url().startsWith(base.origin) && r.status() >= 400)
        errors.push(r.url());
    });
    await page.route("https://**", (r) => r.abort());
    page.setDefaultTimeout(15000);
    if (width === 320)
      await page.addInitScript(() => {
        const original = HTMLCanvasElement.prototype.getContext;
        HTMLCanvasElement.prototype.getContext = function (type, ...args) {
          return type === "webgl2" ? null : original.call(this, type, ...args);
        };
      });
    await page.goto(new URL("anatomy/", base).href);
    const fits = async () =>
      assert.ok(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        page.url(),
      );
    await page.getByText("Begin the journey", { exact: false }).waitFor();
    await fits();
    await page.getByText("Explore by object", { exact: true }).click();
    await page.locator('dialog a[href="#chapter=earth"]').click();
    await page.getByRole("button", { name: "Outer core", exact: true }).click();
    await page.locator(".an-views").getByText("Exploded").click();
    await page.reload();
    await page
      .getByRole("heading", { name: "Outer core", exact: true })
      .waitFor();
    await fits();
    if (width === 320) await page.locator(".an-diagram").waitFor();
    else {
      await page.locator("canvas").press("ArrowRight");
      for (const name of [
        "Zoom in",
        "Zoom out",
        "Auto rotate",
        "Pause rotation",
        "Reset view",
      ])
        await page.getByRole("button", { name, exact: true }).click();
      await page.locator(".an-views").getByText("Isolate").click();
      await page.goBack();
      await page
        .locator(".an-views [aria-current=true]")
        .filter({ hasText: "Exploded" })
        .waitFor();
    }
    await page.locator(".an-views").getByText("Depth scan").click();
    const depth = page.getByRole("slider", { name: "Depth below land" });
    await depth.press("End");
    await page
      .getByRole("heading", { name: "Inner core", exact: true })
      .waitFor();
    assert.ok(page.url().includes("value=6371"));
    await depth.press("Home");
    await page.getByRole("heading", { name: "Crust", exact: true }).waitFor();
    await page.getByText("How do we know?").click();
    await page.getByText("Compare planets").click();
    await page.locator("select").selectOption("mars");
    await fits();
    if (width === 1366 || width === 390) {
      for (const c of chapters) {
        await page.evaluate((id) => (location.hash = "chapter=" + id), c.id);
        await page
          .getByRole("heading", { name: c.title, exact: true })
          .waitFor();
        if (!c.world && !c.scene) {
          await page.locator(".an-image-open").click();
          const photo = page.locator(".an-photo-stage img");
          await page
            .locator(".an-image-bar small")
            .filter({ hasText: "PX" })
            .waitFor();
          const before = await photo.boundingBox();
          await page.getByRole("button", { name: "Zoom image in" }).click();
          await page.waitForFunction(
            (w) =>
              document.querySelector(".an-photo-stage img").clientWidth >
              w * 1.5,
            before.width,
          );
          await page.keyboard.press("Escape");
          await page.locator(".an-image").waitFor({ state: "detached" });
        }
        for (const [id, name] of Object.entries(c.views)) {
          await page
            .locator(".an-views")
            .getByText(name, { exact: true })
            .click();
          await page
            .locator(".an-views [aria-current=true]")
            .filter({ hasText: name })
            .waitFor();
          if (["infrared", "optical"].includes(id))
            await page.waitForFunction(
              () => document.querySelector(".an-survey")?.naturalWidth > 0,
            );
          else await page.locator("canvas").waitFor();
          if (id === "seismic") await page.locator(".an-trace").click();
          if (await page.locator(".an-instrument").count())
            await page.locator(".an-instrument input").press("Home");
          if (await page.locator("input[type=range]").count())
            await page.locator("input[type=range]").press("End");
          await fits();
        }
      }
    }
    assert.deepEqual(errors, []);
    console.log(width, "passed");
    await page.close();
  }
} finally {
  await browser.close();
}
