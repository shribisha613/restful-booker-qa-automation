import { Page, Locator } from "@playwright/test";

export class AdminPage {
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly logoutButton: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    this.page = page;

    this.usernameInput = page.getByRole("textbox", {
      name: "Username",
      exact: true,
    });

    this.passwordInput = page.getByRole("textbox", {
      name: "Password",
      exact: true,
    });

    this.loginButton = page.getByRole("button", {
      name: "Login",
      exact: true,
    });

    this.logoutButton = page.getByRole("button", {
      name: "Logout",
      exact: true,
    });

    this.errorMessage = page.getByText("Invalid credentials", {
      exact: true,
    });
  }

  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async logout() {
    await this.logoutButton.click();
  }
}
