import { Page } from "@playwright/test";
import { DashboardBasePage } from "../dashboard-base.page";

export class LoginPage extends DashboardBasePage {
  constructor(page: Page) {
    super(page);
  }

  xpathUsername = '//input[@id="user_login"]';
  xpathPassword = '//input[@id="user_pass"]';
  xpathBtnLogin = '//input[@id="wp-submit"]';

  async navigateToLogin() {
    await this.page.goto(`/wp-admin`);
  }

  async login(username: string, password: string) {
    await this.page.locator(this.xpathUsername).fill(username);
    await this.page.locator(this.xpathPassword).fill(password);
    await this.page.locator(this.xpathBtnLogin).waitFor({ state: "visible" });
    await this.page.locator(this.xpathBtnLogin).click();
  }
}
