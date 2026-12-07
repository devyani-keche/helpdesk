import { expect, test } from "@playwright/test";

test("requester can create a ticket from the portal", async ({ page }) => {
  const title = `Playwright printer jam ${Date.now()}`;

  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "Two workspaces, one ticket queue" }),
  ).toBeVisible();

  await page.getByRole("button", { name: "Anita Sharma" }).click();
  await page.getByRole("button", { name: "Enter requester portal" }).click();
  await expect(
    page.getByRole("heading", { name: "Hi, Anita Sharma" }),
  ).toBeVisible();

  await page.getByRole("link", { name: "New request" }).click();
  await expect(
    page.getByRole("heading", { name: "Create ticket" }),
  ).toBeVisible();

  await page.getByLabel("Title").fill(title);
  await page.getByLabel("Description").fill(
    "The floor 2 badge printer is jammed and visitors cannot be checked in.",
  );
  await page.getByLabel("Priority").selectOption("high");
  await page.getByRole("button", { name: "Create ticket" }).click();

  await expect(page.getByRole("heading", { name: title })).toBeVisible();
  await expect(page.getByText("Requested by Anita Sharma")).toBeVisible();
});
