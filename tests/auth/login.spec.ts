import { test, expect } from "@playwright/test";
import { HomePage } from "../pages/HomePage";
import { AdminPage } from "../pages/AdminPage";

test.describe("Admin authentication", () => {
  test("Admin can log in and log out successfully", async ({ page }) => {
    const homePage = new HomePage(page);
    const adminPage = new AdminPage(page);

    await homePage.navigate();

    await homePage.openAdminLogin();

    await adminPage.login("admin", "password");

    await expect(adminPage.logoutButton).toBeVisible();

    await adminPage.logout();

    await expect(homePage.adminLink).toBeVisible();
  });
});
