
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
            image: "Test.png",
            description: "This Room was created through automated API testing - appraisal goal",
            roomPrice: 600,
            features: ["WiFi", "Safe"],
        };

        const response = await request.post("/api/room/", {
            data: roomData,
        });
        expect(response.status()).toBe(200)
    });

    test("should display error message when room price exceeds 999", async ({request})=>{
       const loginResponse = await request.post( `${process.env.BACKEND_AUTH_URL}/login`, {
            data: {
                username: "admin",
                password: "password",
            },
        });

        expect(loginResponse.status()).toBe(200)
        const roomData = {
        roomName: `API-Test-${Date.now()}`,
        type: "Suite",
        accessible: true,
        image: "test.png",
        description: "Testing room creation with a price exceeding the maximum limit (rs 999)",
        roomPrice: 1100,
        features: ["WiFi", "Safe"],
        }


        const response = await request.post("/api/room",{
            data: roomData
        })

        const responseBody = await response.json()
        expect(response.status()).toBe(400)
        expect(responseBody.errors).toContain("must be less than or equal to 999")


    })
});
