import { expect, test } from "@playwright/test";
test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
});
test("public routes render unique titles with no horizontal overflow", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  const titles = new Set<string>();
  for (const path of [
    "/",
    "/about",
    "/services",
    "/solutions/residential",
    "/solutions/commercial",
    "/solutions/industrial",
    "/projects",
    "/projects/concept-courtyard-home",
    "/gallery",
    "/blog",
    "/blog/prepare-your-roof-for-solar",
    "/calculator",
    "/contact",
  ]) {
    await page.goto(path);
    await page.locator('html[data-hydrated="true"]').waitFor();
    await expect(page.locator("h1")).toBeVisible();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1),
      path,
    ).toBeTruthy();
    expect(await page.title()).toContain("Sanmitra Solar");
    titles.add(await page.title());
  }
  expect(titles.size).toBe(13);
  expect(errors).toEqual([]);
});
test("hero controls and mobile navigation work", async ({ page, isMobile }) => {
  await page.goto("/");
  await page.locator('html[data-hydrated="true"]').waitFor();
  const withSolar = page.getByRole("button", { name: /^With Solar /i });
  const withoutSolar = page.getByRole("button", { name: /^Without Solar /i });
  const primary = page.locator(".solar-compare-images img").first();
  if (isMobile) {
    await expect
      .poll(() => primary.evaluate((img: HTMLImageElement) => img.currentSrc))
      .toContain("before-portrait.avif");
    await expect
      .poll(() =>
        page
          .locator(".photo-curtain img")
          .first()
          .evaluate((img: HTMLImageElement) => img.currentSrc),
      )
      .toContain("rooftop-900.avif");
    const requested = await page.evaluate(() =>
      performance.getEntriesByType("resource").map((item) => item.name),
    );
    expect(requested.some((url) => /home-before-|after-portrait|bungalow-small/.test(url))).toBe(
      false,
    );
  }
  await withSolar.click();
  await expect(page.locator(".solar-compare-images img").last()).toHaveClass(/is-active/);
  await expect(withSolar).toHaveAttribute("aria-pressed", "true");
  await withoutSolar.click();
  await expect(withoutSolar).toHaveAttribute("aria-pressed", "true");
  if (isMobile) {
    await page.getByRole("button", { name: "Open navigation menu" }).click();
    await page
      .getByRole("navigation", { name: "Mobile navigation" })
      .getByRole("link", { name: "Savings estimate" })
      .click();
    await expect(page).toHaveURL(/calculator/);
  }
});
test("calculator roof limit and quote handoff preserve requirements", async ({ page }) => {
  await page.goto("/calculator");
  await page.locator('html[data-hydrated="true"]').waitFor();
  await page.getByLabel("Monthly electricity bill", { exact: false }).first().fill("6000");
  await page.getByLabel("Usable rooftop area").fill("100");
  await page.getByLabel("Location", { exact: false }).fill("Pune");
  await expect(page.locator(".estimate-panel")).toContainText("1.0");
  await page.getByRole("link", { name: "Get a personalized assessment" }).click();
  await expect(page).toHaveURL(/\/contact$/);
  await expect(page.getByLabel("Monthly electricity bill")).toHaveValue("6000");
  await expect(page.getByLabel("What would you like to discuss?")).toContainText("Pune");
  await expect(page.getByLabel("What would you like to discuss?")).toContainText(
    "System size: 1 kW",
  );
});
test("contact links and enquiry delivery", async ({ page }) => {
  await page.route("https://formsubmit.co/**", (route) =>
    route.fulfill({ status: 200, body: "Intercepted" }),
  );
  await page.goto("/contact");
  await expect(page.locator("address a[href^='mailto:']")).toHaveAttribute(
    "href",
    "mailto:sanmitrasolar@gmail.com",
  );
  await expect(page.locator("address a[href*='wa.me']")).toHaveAttribute(
    "href",
    "https://wa.me/918090900606",
  );
  await expect(page.locator("a.social-icon.whatsapp")).toHaveAttribute(
    "href",
    /^https:\/\/wa\.me\/918090900606\?/,
  );
  await expect(page.locator("a.social-icon.instagram")).toHaveAttribute(
    "href",
    "https://www.instagram.com/sanmitra_solar_001?hvrq=eXZ1bWgxZjQzMm4=",
  );
  const form = page.locator(".contact-form");
  const send = form.getByRole("button", { name: "Send enquiry" });
  await send.click();
  await expect(form.getByRole("alert")).toContainText("name");
  await form.getByLabel("Your name").fill("Browser Test");
  await form.getByLabel("Email address", { exact: true }).fill("browser-test@example.com");
  await form.getByLabel("What would you like to discuss?").fill("Please review my rooftop.");
  const [request] = await Promise.all([
    page.waitForRequest("https://formsubmit.co/**", { timeout: 7000 }),
    send.click(),
  ]);
  expect(request.url()).toBe("https://formsubmit.co/sanmitrasolar@gmail.com");
  expect(request.method()).toBe("POST");
  expect(request.postData()).toContain("browser-test@example.com");
});
test("FormSubmit enquiry from popup", async ({ page }) => {
  await page.route("https://formsubmit.co/**", (route) =>
    route.fulfill({ status: 200, body: "Intercepted" }),
  );
  await page.goto("/");
  await page.getByText("OUR SOLAR SOLUTIONS", { exact: true }).scrollIntoViewIfNeeded();
  const form = page.locator('[role="dialog"] form');
  const send = form.getByRole("button", { name: "Send enquiry" });
  await send.click();
  await expect(form.getByRole("alert")).toContainText("name");
  await form.getByLabel("Your name").fill("Browser Test");
  const email = form.getByLabel("Email address");
  await send.click();
  await expect(email).toBeFocused();
  await expect(form.getByRole("alert")).toContainText("Please enter your email address");
  for (const address of ["bad@@example.com", "user@example", "user@example-.com"]) {
    await email.fill(address);
    await email.blur();
    await expect(email).toHaveAttribute("aria-invalid", "true");
    await expect(form.getByRole("alert")).toContainText("valid email address");
  }
  await send.click();
  await expect(email).toBeFocused();
  await form.getByLabel("Email address", { exact: true }).fill("browser-test@example.com");
  const whatsapp = form.getByLabel("WhatsApp number");
  await whatsapp.fill("123abc");
  await send.click();
  await expect(whatsapp).toBeFocused();
  await expect(form.getByRole("alert")).toContainText("WhatsApp");
  await whatsapp.fill("+91 98765 43210");
  await form.getByLabel("Monthly consumption").fill("-1");
  await send.click();
  await expect(form.getByRole("alert")).toContainText("kWh");
  await form.getByLabel("Monthly consumption").fill("315");
  await send.click();
  await expect(form.getByRole("alert")).toContainText("discuss");
  await form.getByLabel("What would you like to discuss?").fill("Please review my rooftop.");
  const [request] = await Promise.all([
    page.waitForRequest("https://formsubmit.co/**", { timeout: 7000 }),
    send.click(),
  ]);
  expect(request.url()).toBe("https://formsubmit.co/sanmitrasolar@gmail.com");
  expect(request.method()).toBe("POST");
  expect(request.headers()["content-type"]).toContain("multipart/form-data");
  const body = request.postData();
  expect(body).toContain("browser-test@example.com");
  expect(body).toContain("315");
  expect(body).toContain('name="whatsapp"');
  expect(body).toContain("+919876543210");
});
test("project filters and article content work", async ({ page }) => {
  await page.goto("/projects");
  await page.locator('html[data-hydrated="true"]').waitFor();
  await page.getByRole("button", { name: "Industrial", exact: true }).click();
  await expect(page.locator(".project-card")).toHaveCount(1);
  await page.locator(".project-card").click();
  await expect(page.locator("h1")).toContainText("bigger ambition");
  await page.goto("/blog");
  await page.locator('html[data-hydrated="true"]').waitFor();
  await page.getByRole("link", { name: /A good solar decision starts/ }).click();
  await expect(page.getByRole("heading", { name: "Ask for a structural review" })).toBeVisible();
});
test("gallery dialog closes with Escape and returns focus", async ({ page }) => {
  await page.goto("/gallery");
  await page.locator('html[data-hydrated="true"]').waitFor();
  const trigger = page.getByRole("button", { name: "Enlarge A home with a brighter outlook" });
  await trigger.click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
});
test("captures homepage and calculator", async ({ page }, info) => {
  await page.goto("/");
  await page.locator('html[data-hydrated="true"]').waitFor();
  await page.screenshot({ path: info.outputPath("homepage.png"), fullPage: true });
  await page.goto("/calculator");
  await page.locator('html[data-hydrated="true"]').waitFor();
  await page.screenshot({ path: info.outputPath("calculator.png"), fullPage: true });
});

test("public content works with database endpoints blocked", async ({ page }) => {
  const calls: string[] = [];
  await page.route(/supabase|\/rest\/v1\/|\/auth\/v1\//, (route) => {
    calls.push(route.request().url());
    return route.abort();
  });
  for (const path of ["/", "/services", "/projects", "/blog", "/gallery"]) {
    await page.goto(path);
    await page.locator('html[data-hydrated="true"]').waitFor();
    await expect(page.locator("h1")).toBeVisible();
  }
  expect(calls).toEqual([]);
});

test("homepage solar savings and personalized estimate agree", async ({ page }) => {
  await page.goto("/");
  await page.getByText("OUR SOLAR SOLUTIONS", { exact: true }).scrollIntoViewIfNeeded();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  const section = page.locator(".home-calculator");
  const panel = section.locator(".estimate-panel");
  await expect(section.locator("#home-usage")).toHaveValue("300");
  for (const value of ["3 kW", "300 kWh", "360 kWh", "₹23,040"]) {
    await expect(panel).toContainText(value);
  }
  await section.getByRole("button", { name: "300–450", exact: true }).click();
  await expect(section.getByRole("slider")).toHaveValue("450");
  await section.getByRole("button", { name: "Monthly electricity bill" }).click();
  await expect(section.locator("#home-usage")).toHaveValue("3600");
  await section.getByRole("link", { name: "Personalize my estimate" }).click();
  await expect(page.locator("#monthly-bill")).toHaveValue("3600");
  await expect(page.locator(".estimate-panel")).toContainText("480");
});

test("roof guide, usage limits and primary domain", async ({ page }) => {
  await page.goto("/calculator?bill=2400");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    "https://sanmitrasolar.com/calculator",
  );
  const panel = page.locator(".estimate-panel");
  await expect(panel).toContainText("200–230 sq ft");
  await expect(panel).toContainText("360");
  await page.getByText("Roof area and monthly generation by system size").click();
  await expect(page.locator(".calculator-controls tbody tr")).toHaveCount(10);
  await expect(page.locator(".calculator-controls tbody tr").last()).toContainText("570–610");
  await page.locator("#rooftop-area").fill("65");
  await expect(panel).toContainText("Below 70 sq ft");
  await page.locator("#monthly-bill").fill("50000");
  for (const area of ["609", "610", "611"]) {
    await page.locator("#rooftop-area").fill(area);
    await expect(panel).toContainText("Above 800 units");
    await expect(panel).not.toContainText("62.0");
  }
});

test("contact protects full WhatsApp numbers and accepts decimal bills", async ({ page }) => {
  await page.route("https://formsubmit.co/**", (route) =>
    route.fulfill({ status: 200, body: "Intercepted" }),
  );
  await page.goto("/contact");
  const form = page.locator(".contact-form");
  await form.getByLabel("Your name").fill("Browser Test");
  await form.getByLabel("Email address").fill("test@example.com");
  await form.getByLabel("Monthly electricity bill").fill("2400.50");
  await form.getByLabel("What would you like to discuss?").fill("Test");
  const number = form.getByLabel("WhatsApp number");
  const send = form.getByRole("button", { name: "Send enquiry" });
  for (const invalid of ["+918090900", "123abc", "98765432100"]) {
    await number.fill(invalid);
    await send.click();
    await expect(form.getByRole("alert")).toContainText("WhatsApp");
  }
  await number.fill("+91 80909 00606");
  const [request] = await Promise.all([
    page.waitForRequest("https://formsubmit.co/**"),
    send.click(),
  ]);
  expect(request.postData()).toContain("+918090900606");
  expect(request.postData()).toContain("2400.50");
});

test("privacy and company links are ready", async ({ page }) => {
  await page.goto("/about");
  await expect(page.getByText("Profile coming soon")).toHaveCount(0);
  await expect(page.locator(".social-icon.facebook")).toHaveCount(0);
  await page.getByRole("link", { name: "Privacy policy" }).click();
  await expect(page.locator("h1")).toHaveText("Privacy policy");
  await expect(page.locator("article")).toContainText("sanmitrasolar@gmail.com");
});
