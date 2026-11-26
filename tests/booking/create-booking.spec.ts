
import { test, expect } from "@playwright/test";
import { BookingPage } from "../pages/BookingPage";

test.describe("Customer Room Booking", () => {
    test.beforeEach(async ({ page }) => {
        await page.goto("/");
    });

    test("Test room booking with valid customer details", async ({ page }) => {
        const bookingPage = new BookingPage(page);
        await bookingPage.navigate();
        await bookingPage.selectRoom(1);
        await bookingPage.selectBookingDate();
        await bookingPage.openReservationForm();
        await bookingPage.fillCustomerDetails(
            "Jane",
            "Doe",
            "jane@gmail.com",
            "54869758968",
        );
        
        await bookingPage.submitReservation();
        await expect(
            bookingPage.bookingConfirmedHeading
        ).toBeVisible();
        await expect(bookingPage.checkReturnHomeStatus).toBe("true")
    });
});
