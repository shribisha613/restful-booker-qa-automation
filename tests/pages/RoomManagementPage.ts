import { Page, Locator } from "@playwright/test";

export class RoomManagementPage {
  readonly page: Page;
  readonly roomNameInput: Locator;
  readonly roomTypeSelect: Locator;
  readonly accessibleSelect: Locator;
  readonly roomPriceInput: Locator;
  readonly refreshmentsCheckbox: Locator;
  readonly safeCheckbox: Locator;
  readonly createButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.roomNameInput = page.getByTestId("roomName");
    this.roomTypeSelect = page.locator("#type");
    this.accessibleSelect = page.locator("#accessible");
    this.roomPriceInput = page.locator("#roomPrice");
    this.refreshmentsCheckbox = page.getByRole("checkbox", {
      name: "Refreshments",
      exact: true,
    });

    this.safeCheckbox = page.getByRole("checkbox", {
      name: "Safe",
      exact: true,
    });

    this.createButton = page.getByRole("button", {
      name: "Create",
      exact: true,
    });
  }

  async createRoom(
    roomName: string,
    roomType: string,
    accessible: "true" | "false",
    roomPrice: string,
  ) {
    await this.roomNameInput.fill(roomName);
    await this.roomTypeSelect.selectOption(roomType);
    await this.accessibleSelect.selectOption({ value: accessible });
    await this.roomPriceInput.fill(roomPrice);
    await this.refreshmentsCheckbox.check();
    await this.safeCheckbox.check();
    await this.createButton.click();
  }
}
