import { test, expect } from "@playwright/test";
import { HomePage } from "../pages/HomePage";
import { AdminPage } from "../pages/AdminLoginPage";
import { RoomManagementPage } from "../pages/RoomManagementPage";

test.describe("Room Management", () => {
  test.beforeEach(async ({ page }) => {
    const homePage = new HomePage(page);
    const adminPage = new AdminPage(page);
    await homePage.navigate();
    await homePage.openAdminLogin();
    await adminPage.login("admin", "password");
    await expect(adminPage.logoutButton).toBeVisible();
  });

  test("Test room creation with valid details", async ({ page }) => {
    const roomManagementPage = new RoomManagementPage(page);
    await roomManagementPage.createRoom("110", "Family", "true", "302");
    await expect(page.getByText("110", { exact: true })).toBeVisible();
  });

  test("Test room creation with price exceeding the maximum limit", async ({page})=>{
    const roomManagementPage = new RoomManagementPage(page)
    await roomManagementPage.createRoom("115", "Double", "true", "5866")
    await expect(page.getByText("must be less than or equal to 999", {exact: true})).toBeVisible();
  })
});
