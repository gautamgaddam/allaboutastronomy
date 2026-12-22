const { chromium } = await import(
  process.env.PLAYWRIGHT_MODULE || "playwright"
);
const base = new URL(process.argv[2] || "http://localhost:5173/");
import assert from "node:assert/strict";
const b = await chromium.launch({
  channel: process.env.CHROME_CHANNEL,
  args: ["--enable-unsafe-swiftshader"],
});
try {
  for (let width of [390, 1280, 320]) {
    const errors = [];
    let p = await b.newPage({
      viewport: {
        width,
        height: width === 390 ? 844 : width === 320 ? 600 : 800,
      },
      reducedMotion: "reduce",
    });
    p.on("pageerror", (e) => errors.push(e.message));
    await p.route("https://**", (r) => r.abort());
    await p.goto(new URL("universe/", base).href, {
      waitUntil: "domcontentloaded",
    });
    p.setDefaultTimeout(6000);
    await p.waitForSelector(".sky-trails div+div button:enabled");
    assert.equal(await p.locator(".sky-trails div+div button").count(), 5);
    await p.waitForSelector(".sky-trails div+div button:disabled", {
      state: "hidden",
    });
    assert.equal(
      await p.locator(".sky-trails a").getAttribute("href"),
      new URL("anatomy/", base).pathname,
    );
    const titleBox = await p.locator(".viewport-header strong").boundingBox();
    const tools = await p.locator(".sky-tools").boundingBox();
    assert.ok(
      titleBox.x + titleBox.width <= tools.x,
      "Title overlaps sky controls",
    );
    let n = 0;
    for (const route of await p.locator(".sky-trails div+div button").all()) {
      await route.click();
      for (;;) {
        const title = await p.locator(".trail-story strong").innerText();
        n++;
        if (title === "Orion Nebula") {
          await p.locator(".trail-actions button").first().click();
          await p.waitForSelector(".sky-map canvas");
          await p.locator(".trail-return").click();
          assert.equal(
            await p.locator(".trail-story strong").innerText(),
            title,
          );
        }
        let next = p.locator(".trail-actions button").last();
        const end = (await next.innerText()).includes("Finish");
        await next.click();
        if (end) break;
        if (n > 18) throw Error("loop");
      }
    }
    assert.equal(n, 16);
    assert.deepEqual(errors, []);
    assert.equal(
      await p.locator(".sky-tools button").nth(2).getAttribute("aria-pressed"),
      "true",
    );
    console.log(width, n, "trail stops passed");
    await p.close();
  }
} finally {
  await b.close();
}
