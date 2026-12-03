import { test, expect } from "@playwright/test";
import { HomePage } from "../pages/HomePage";
import { AdminPage } from "../pages/AdminLoginPage";
import { RoomManagementPage } from "../pages/RoomManagementPage";

test.describe("Room Management", () => {
  let createdRoomId: number | undefined;
  test.beforeEach(async ({ page }) => {
    const homePage = new HomePage(page);
    const adminPage = new AdminPage(page);
    await homePage.navigate();
    await homePage.openAdminLogin();
    await adminPage.login("admin", "password");
    await expect(adminPage.logoutButton).toBeVisible();
  });

  test.afterEach(async ({ page }) => {
        if (createdRoomId === undefined) {
            return;
        }

        const deleteResponse = await page.context().request.delete(
            `/api/room/${createdRoomId}`
        );
        expect(deleteResponse.status()).toBe(202);
        const roomsResponse = await page.context().request.get(`/api/room/`)
        expect(roomsResponse.status()).toBe(200);
        const roomsBody = await roomsResponse.json();
        const roomStillExists = roomsBody.rooms.some(
          (room: {roomid:number}) =>
            room.roomid === createdRoomId
        )
        expect(roomStillExists).toBe(false);
        createdRoomId = undefined;

      })


  test("Test room creation with valid details", async ({ page }) => {
    const roomManagementPage = new RoomManagementPage(page);
    const roomName = `UI-Test-${Date.now()}`;
    await roomManagementPage.createRoom(roomName, "Family", "true", "302");
    await expect(page.getByText(roomName, { exact: true })).toBeVisible();
    const roomsResponse = await page.request.get("/api/room/");
    expect(roomsResponse.status()).toBe(200);

    const roomsBody = await roomsResponse.json();

    const createdRoom = roomsBody.rooms.find(
        (room: { roomName: string; roomid: number }) =>
            room.roomName === roomName
    );

    expect(createdRoom).toBeDefined();

    if (!createdRoom) {
        throw new Error("Created room was not found in the room list");
    }

    createdRoomId = createdRoom.roomid;
  });

  test("Test room creation with price exceeding the maximum limit", async ({page})=>{
    const roomName = `Invalid-Test-${Date.now()}`;
    const roomManagementPage = new RoomManagementPage(page)
    await roomManagementPage.createRoom(roomName, "Double", "true", "5866")
    await expect(page.getByText("must be less than or equal to 999", {exact: true})).toBeVisible();
  })
});
