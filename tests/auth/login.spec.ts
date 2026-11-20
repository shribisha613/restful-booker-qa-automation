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
    const homePage = new HomePage(page);
    await adminPage.login("admin", "password");
    await expect(adminPage.logoutButton).toBeVisible();
    await adminPage.logout();
    await expect(homePage.adminLink).toBeVisible();
  });

  test("Test login functionality with invalid username", async ({ page }) => {
    const adminPage = new AdminPage(page);
    await adminPage.login("testuser", "password");
    await expect(adminPage.errorMessage).toBeVisible();
    await expect(adminPage.usernameInput).toBeVisible();
    await expect(adminPage.passwordInput).toBeVisible();
  });

  test("Test login functionality with invalid password", async ({ page }) => {
    const adminPage = new AdminPage(page);
    await adminPage.login("admin", "wrongpassword");
    await expect(adminPage.errorMessage).toBeVisible();
    await expect(adminPage.usernameInput).toBeVisible();
    await expect(adminPage.passwordInput).toBeVisible();
  });

  test("Test login functionality when credentials are empty", async ({
    page,
  }) => {
    const adminPage = new AdminPage(page);
    await adminPage.login("","");
    await expect(adminPage.errorMessage).toBeVisible();
    await expect(adminPage.usernameInput).toBeVisible();
    await expect(adminPage.passwordInput).toBeVisible();
  });
});
