import { test, expect } from "@playwright/test";
test("all pages render without overflow or JS errors", async ({
  page,
}, info) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  for (const route of [
    "/",
    "/bilgi",
    "/kuruluslar",
    "/sss",
    "/etkinlikler",
    "/destek",
    "/oyun",
    "/chatbot",
    "/hakkinda",
    "/iletisim",
  ]) {
    await page.goto(route);
    await expect(page.locator("main h1")).toBeVisible();
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    ).toBe(true);
    if (route === "/")
      await page.screenshot({
        path: `test-results/home-${info.project.name}.png`,
        fullPage: true,
      });
  }
  expect(errors).toEqual([]);
});
test("chat, quiz, FAQ and city filter work", async ({ page }) => {
  await page.goto("/chatbot");
  await page
    .getByLabel("Sorunu yaz", { exact: true })
    .fill("Sigarayı bırakmak istiyorum");
  await page.getByRole("button", { name: "Soruyu gönder" }).click();
  await expect(page.locator(".message.assistant").last()).toContainText("171");
  await expect(
    page.locator(".message.assistant").last().locator("a"),
  ).toHaveAttribute("href", /saglik.gov.tr/);
  await page.goto("/oyun");
  await page.getByLabel("Evet, profesyonel destekle tedavi mümkündür.").check();
  await page.getByLabel("ALO 171", { exact: true }).check();
  await page.getByLabel("Sakin ve yargılamadan konuşmak").check();
  await page.getByRole("button", { name: "Yanıtlarımı kontrol et" }).click();
  await expect(page.getByText("3 / 3 doğru yanıt")).toBeVisible();
  await page.goto("/sss");
  await page.getByLabel("Sorularda ara").fill("sigara");
  await expect(page.locator("details")).toHaveCount(1);
  await page.locator("summary").click();
  await expect(page.locator("details p")).toContainText("171");
  await page.goto("/destek");
  await page.getByLabel("Şehir seç").selectOption("Ankara");
  await expect(page.locator(".center-list article")).toHaveCount(1);
  await expect(page.locator(".center-list")).toContainText("Çankaya");
});
test("contact writes feedback and mobile menu opens", async ({
  page,
}, info) => {
  await page.goto("/iletisim");
  await page.getByLabel("Adın", { exact: true }).fill("Demo Öğrenci");
  await page.getByLabel("E-posta adresin").fill("demo@example.com");
  await page
    .getByLabel("Mesajın", { exact: true })
    .fill("Bu yalnızca otomatik test geri bildirimidir.");
  await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: "Geri bildirimi kaydet" }).click();
  await expect(page.getByRole("status")).toContainText("kaydedildi");
  if (info.project.name === "mobile") {
    await page.getByRole("button", { name: "Menüyü aç" }).click();
    await page
      .getByRole("navigation")
      .getByRole("link", { name: "Kuruluşlar", exact: true })
      .click();
    await expect(page.locator("h1")).toContainText("güçlüyüz");
  }
});
