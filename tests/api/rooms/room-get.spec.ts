import { test, expect } from "@playwright/test";

test.describe("Room API - GET Tests", () => {
    test("should retrieve all available rooms", async ({ request }) => {
        const response = await request.get("/api/room/");
        expect(response.status()).toBe(200);
        const responseBody = await response.json();
        expect(responseBody).toHaveProperty("rooms")
        expect(Array.isArray(responseBody.rooms)).toBeTruthy();
        expect(responseBody.rooms.length).toBeGreaterThan(0);
        const room = responseBody.rooms[0];
        expect(room).toHaveProperty("roomid");
        expect(room).toHaveProperty("roomName");
        expect(room).toHaveProperty("type");
        expect(room).toHaveProperty("accessible");
        expect(room).toHaveProperty("description");
        expect(room).toHaveProperty("image");
        expect(room).toHaveProperty("roomPrice");
        expect(room).toHaveProperty("features");

    });

    test("should retrieve a room by ID", async ({ request }) => {
        const response = await request.get("/api/room/1");
        expect(response.status()).toBe(200);
        const room = await response.json();
        expect(room).toHaveProperty("roomid");
        expect(room).toHaveProperty("roomName");
        expect(room).toHaveProperty("type");
        expect(room).toHaveProperty("roomPrice");
    });
});