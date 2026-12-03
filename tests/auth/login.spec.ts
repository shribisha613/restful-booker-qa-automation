import { test, expect } from "@playwright/test";
import { HomePage } from "../pages/HomePage";
import { AdminPage } from "../pages/AdminLoginPage";

test.describe("Admin Authentication", () => {
  test.beforeEach(async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.navigate();
    await homePage.openAdminLogin();
  });

  test("Test login functionality with valid credentials", async ({ page }) => {
    const adminPage = new AdminPage(page);
    await adminPage.login("admin", "password");
    await expect(adminPage.logoutButton).toBeVisible();
  });

  [
    {
      scenario: "invalid username",
      username: "testuser",
      password: "password",
    },
    {
      scenario: "invalid password",
      username: "admin",
      password: "wrongpassword",
    },
    {
      scenario: "empty credentials",
      username: "",
      password: "",
    },
  ].forEach(({ scenario, username, password }) => {
    test(`Test login functionality with ${scenario}`, async ({ page }) => {
      const adminPage = new AdminPage(page);
      await adminPage.login(username, password);
      await expect(adminPage.errorMessage).toBeVisible();
      await expect(adminPage.usernameInput).toBeVisible();
      await expect(adminPage.passwordInput).toBeVisible();
    });
  });
});
