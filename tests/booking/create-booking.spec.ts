
import { test, expect } from "@playwright/test";
import { BookingPage } from "../pages/BookingPage";

test.describe("Customer Room Booking", () => {

    let bookingId: number | undefined
    test.beforeEach(async ({ page }) => {
        bookingId = undefined
        await page.goto("/");
    });


    test.afterEach(async ({request})=>{ 
        if (bookingId === undefined) return
        const loginResponse = await request.post(`${process.env.BACKEND_AUTH_URL}/login`, {
            data :{
                "username" : "admin",
                "password" : "password"
            }
        })
        expect(loginResponse.status()).toBe(200)
        const deleteResponse = await request.delete(`/api/booking/${bookingId}`)
        expect(deleteResponse.status()).toBe(202)      

    })

    test("should book a room with valid customer details", async ({ page }) => {
        const bookingPage = new BookingPage(page);
        await bookingPage.navigate();
        await bookingPage.selectRoom(0);
        await bookingPage.openReservationForm();
        await bookingPage.fillCustomerDetails(
            "Jane",
            "Doe",
            "jane@gmail.com",
            "54869758968",
        );
        const bookingResponsePromise = page.waitForResponse(response => 
            response.url().includes("/api/booking") && response.request().method() === "POST"
        )
        await bookingPage.submitReservation();

        const bookingResponse = await bookingResponsePromise;
        expect(bookingResponse.status()).toBe(201);
        const responseBody = await bookingResponse.json()
        bookingId = responseBody.bookingid
        expect(bookingId).toBeDefined();

        await expect(bookingPage.bookingConfirmedHeading).toBeVisible();
        await expect(bookingPage.returnHomeLink).toBeVisible()
    });
});
