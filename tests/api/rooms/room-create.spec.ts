
import { test, expect } from "@playwright/test";

test.describe("Room API - POST Tests", () => {
    test("should create a room with valid details", async ({ request }) => {
        const loginResponse = await request.post( `${process.env.BACKEND_AUTH_URL}/login`, {
            data: {
                username: "admin",
                password: "password",
            },
        });
        expect(loginResponse.status()).toBe(200);
        expect(loginResponse.headers()["set-cookie"]).toContain("token=")
        
        const roomData = {
            roomName: `API-Test-${Date.now()}`,
            type: "Suite",
            accessible: true,
            image: "https://blog.postman.com/wp-content/uploads/2014/07/logo.png",
            description: "This Room was created through automated API testing - appraisal goal",
            roomPrice: 600,
            features: ["WiFi", "Safe"],
        };

        const response = await request.post("/api/room/", {
            data: roomData,
        });

        console.log("Create room status:", response.status());
        console.log("Create room response:", await response.text());

        expect(response.ok()).toBeTruthy();
    });
});
