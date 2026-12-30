import { spawn } from "node:child_process";
import { readFileSync } from "node:fs";
import { chromium } from "playwright";

const catalog = JSON.parse(readFileSync(new URL("../standards/delivery-controls.json", import.meta.url), "utf8"));
const port = 4323;
const baseUrl = `http://127.0.0.1:${port}`;
const server = spawn(process.execPath, ["node_modules/astro/bin/astro.mjs", "preview", "--host", "127.0.0.1", "--port", String(port)], {
  stdio: ["ignore", "pipe", "pipe"],
});
let serverOutput = "";
server.stdout.on("data", (chunk) => { serverOutput += chunk; });
server.stderr.on("data", (chunk) => { serverOutput += chunk; });

const waitForServer = async () => {
  for (let attempt = 0; attempt < 50; attempt += 1) {
    try {
      const response = await fetch(baseUrl);
      if (response.ok) return;
    } catch {
      // The preview server is still starting.
    }
    await new Promise((resolve) => setTimeout(resolve, 200));
  }
  throw new Error(`Astro preview server did not start\n${serverOutput}`);
};

const stopServer = async () => {
  if (server.exitCode !== null) return;
  await new Promise((resolve) => {
    const forceStop = setTimeout(() => {
      if (server.exitCode === null) server.kill("SIGKILL");
    }, 2_000);
    server.once("exit", () => {
      clearTimeout(forceStop);
      resolve();
    });
    server.kill("SIGTERM");
  });
};

const assert = (condition, message) => {
  if (!condition) throw new Error(message);
};

let browser;
try {
  await waitForServer();
  browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  await page.goto(baseUrl, { waitUntil: "networkidle" });

  assert(await page.locator(".compliance-row").count() === 14, "desktop matrix must contain 14 projects");
  assert(await page.locator(".compliance-header abbr").count() === catalog.controls.length, "desktop matrix must include every control");
  assert(await page.locator(".compliance-row").first().locator(".compliance-cell").count() === catalog.controls.length, "matrix rows must align with the catalog");
  const matrixColumns = await page.locator(".compliance-header").evaluate(
    (header) => getComputedStyle(header).gridTemplateColumns.split(" ").length,
  );
  assert(matrixColumns === catalog.controls.length + 1, "desktop grid must fit the project and all controls");
  assert(await page.locator(".project-tasks .task").count() > 4, "selected project must expose granular tasks");
  await page.locator(".compliance-toolbar select").selectOption("desktop");
  assert(await page.locator(".compliance-row").count() === 3, "desktop profile filter must contain three projects");
  await page.locator(".compliance-toolbar select").selectOption("all");

  const study = "https://github.com/SzczepanGrela/inventory-generator/blob/main/docs/case-study.md";
  await page.locator(".matrix-project").filter({ hasText: "Inventory Generator" }).click();
  const link = page.locator(".project-links a").filter({ hasText: /Opis projektu|Case study/i });
  assert(await link.getAttribute("href") === study + "#polski", "Inventory should link to the Polish case study");
  assert(await link.getAttribute("target") === "_blank", "the case study should open in a separate tab");
  await page.locator(".language-switch button").filter({ hasText: "EN" }).click();
  assert(await link.getAttribute("href") === study + "#english", "switching languages should update the case study");

  await page.setViewportSize({ width: 390, height: 844 });
  await page.reload({ waitUntil: "networkidle" });
  const overflows = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
  assert(!overflows, "mobile page must not overflow horizontally");
  assert(await page.locator(".compliance-row").count() === 14, "mobile matrix must retain all projects");
  assert(await page.locator(".compliance-cell b").first().isVisible(), "mobile controls must show textual statuses");

  assert(await link.isVisible() && await link.getAttribute("href") === study + "#english",
    "the mobile Inventory card must keep the English link on reload");
  await page.goto(`${baseUrl}/projects/inventory-generator/`, { waitUntil: "networkidle" });
  assert(await page.locator(".aside-links a", { hasText: "Opis projektu" }).getAttribute("href") === study + "#polski",
    "the project report should link to the Polish case study");
  await page.goto(`${baseUrl}/projects/tic-tac-toe-ai/`, { waitUntil: "networkidle" });
  const game = JSON.parse(readFileSync(new URL("../projects/tic-tac-toe-ai/project.json", import.meta.url), "utf8"));
  assert(await page.locator(".aside-links a", { hasText: "Opis projektu" }).count() === Number(Boolean(game.repository.caseStudy)),
    "only projects with a case study should display its link");
  assert(await page.locator(".compliance-detail-grid > section").count() === catalog.controls.length, "detail page must show every control");
  const unverified = page.locator('.compliance-detail-grid > section[data-compliance-status="unverified"] h3');
  assert(await unverified.filter({ hasText: /^Obsługa strony$/ }).count() === 1, "web experience must await its own acceptance");
  assert(await unverified.filter({ hasText: /^Prywatność i treść$/ }).count() === 1, "privacy and content must await its own acceptance");
  console.log("Browser verification passed for desktop, mobile and project detail views.");
} finally {
  if (browser) await browser.close();
  await stopServer();
}
