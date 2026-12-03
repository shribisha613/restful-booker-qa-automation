import { Page, Locator } from "@playwright/test";

export class BookingPage {
    readonly page: Page;
    readonly roomsLink: Locator;
    readonly bookNowButton: Locator;
    readonly openReservationButton: Locator;
    readonly submitReservationButton: Locator;
    readonly firstNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly emailInput: Locator;
    readonly phoneInput: Locator;
    readonly bookingConfirmedHeading: Locator;
    readonly returnHomeLink: Locator;

    constructor(page: Page) {
        this.page = page;
        this.roomsLink = page
            .locator("#navbarNav")
            .getByRole("link", { name: "Rooms", exact: true });

        this.bookNowButton = page.getByRole("link", {
            name: "Book now",
            exact: true,
        });

        this.openReservationButton = page.locator("#doReservation");

        this.submitReservationButton = page.getByRole("button", {
            name: "Reserve Now",
            exact: true,
        });

        this.firstNameInput = page.getByRole("textbox", {
            name: "Firstname",
            exact: true,
        });

        this.lastNameInput = page.getByRole("textbox", {
            name: "Lastname",
            exact: true,
        });

        this.emailInput = page.getByRole("textbox", {
            name: "Email",
            exact: true,
        });

        this.phoneInput = page.getByRole("textbox", {
            name: "Phone",
            exact: true,
        });

        this.bookingConfirmedHeading = page.getByRole("heading", {
            name: "Booking Confirmed",
            exact: true,
        });

        this.returnHomeLink = page.getByRole("link", {
            name: "Return home",
            exact: true,
        });
    }

    async navigate() {
        await this.roomsLink.click();
    }

    async selectRoom(roomIndex: number) {
        await this.bookNowButton.nth(roomIndex).click();
    }

    async openReservationForm() {
        await this.openReservationButton.click();
    }

    async fillCustomerDetails(
        firstName: string,
        lastName: string,
        email: string,
        phone: string,
    ) {
        await this.firstNameInput.fill(firstName);
        await this.lastNameInput.fill(lastName);
        await this.emailInput.fill(email);
        await this.phoneInput.fill(phone);
    }

    async submitReservation() {
        await this.submitReservationButton.click();
    }

    
}
