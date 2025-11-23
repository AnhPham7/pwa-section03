import { Page } from "@playwright/test";
import { BasePage } from "../base.page";

export class DashboardBasePage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  xpathHeadingDashboard = '//div[@class="wrap"]//h1';
  divDashboardSiteHealthStatus = '//div[@id="dashboard_site_health"]';
  divNewsletter = '//div[@id="jetpack_newsletter_dashboard_widget"]';
  divAtAGlance = '//div[@id="dashboard_right_now"]';
  divActivity = '//div[@id="dashboard_activity"]';
}
