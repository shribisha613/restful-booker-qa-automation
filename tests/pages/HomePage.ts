import { Page, Locator } from "@playwright/test";

export class HomePage {
  readonly page: Page;
  readonly adminLink: Locator;

  constructor(page: Page) {
    this.page = page;

    this.adminLink = page.getByRole("link", {
      name: "Admin",
      exact: true,
    });
  }

  async navigate() {
    await this.page.goto("http://localhost:3003/");
  }

  async openAdminLogin() {
    await this.adminLink.click();
  }
}
