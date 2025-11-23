import { Page } from "@playwright/test";
import { DashboardBasePage } from "../dashboard-base.page";

export class LoginPage extends DashboardBasePage {
  constructor(page: Page) {
    super(page);
  }
}
