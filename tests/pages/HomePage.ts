import { Page, Locator } from "@playwright/test";


export class HomePage {
    private page: Page
    private adminLink: Locator

    public constructor(page: Page){
        this.page = page
        this.adminLink = page.getByRole('link', { name: 'Admin', exact: true })
    }
}