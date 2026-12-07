import assert from "node:assert/strict";
import { chromium } from "playwright-core";
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", (error) => errors.push(error));
  await page.goto(new URL("index.html", import.meta.url).href);
  const rows = page.locator("dl");
  const inputs = page.locator("input");
  assert.ok((await rows.innerText()).includes("$100.00"));
  assert.equal(await rows.locator("dd").count(), 6);
  for (const field of await inputs.all())
    assert.ok(await field.evaluate((node) => node.labels.length));
  for (const [index, value] of [10, 0, 0, 3].entries())
    await inputs.nth(index).fill(String(value));
  assert.ok((await rows.innerText()).includes("1 × $3.34"));
  await page.getByRole("button", { name: "Lunch", exact: true }).click();
  assert.deepEqual(
    await inputs.evaluateAll((nodes) => nodes.map((node) => node.value)),
    ["32", "7", "15", "2"],
  );
  await page.getByRole("button", { name: "Group dinner", exact: true }).click();
  assert.deepEqual(
    await inputs.evaluateAll((nodes) => nodes.map((node) => node.value)),
    ["215", "8.5", "20", "6"],
  );
  await page.getByRole("button", { name: "No tip", exact: true }).click();
  assert.deepEqual(
    await inputs.evaluateAll((nodes) => nodes.map((node) => node.value)),
    ["65", "5", "0", "4"],
  );
  await page.getByRole("button", { name: "Solo", exact: true }).click();
  assert.deepEqual(
    await inputs.evaluateAll((nodes) => nodes.map((node) => node.value)),
    ["18", "0", "10", "1"],
  );
  await page.locator("#reset").click();
  assert.ok((await rows.innerText()).includes("$100.00"));
  await page.setViewportSize({ width: 320, height: 640 });
  assert.ok(
    await page.evaluate(() => document.documentElement.scrollWidth <= 320),
  );
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
