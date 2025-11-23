import { DashboardBasePage } from "@pages/dasboard/dashboard-base.page";
import { test, expect } from "@fixtures/conf.fixture";

test.describe("Dashboard Day 1 Tests", () => {
  test(
    "Login",
    {
      tag: ["@LOGIN_001"],
    },
    async ({ conf, loginPage, dashboardPage }) => {
      test.step("Verify", async () => {
        await loginPage.page.locator(loginPage.xpathUsername).isVisible();
        await loginPage.page.locator(loginPage.xpathPassword).isVisible();
        await loginPage.page.locator(loginPage.xpathBtnLogin).isEnabled();
      });

      test.step("Login and verify success", async () => {
        await loginPage.login(conf.username, conf.password);
        await loginPage.page.waitForURL("**/wp-admin/", { timeout: 10000 });
        await expect(loginPage.page).toHaveURL(/.*\/wp-admin\//);

        await expect(
          dashboardPage.page.locator(dashboardPage.xpathHeadingDashboard)
        ).toHaveText("Dashboard");
        await expect(
          dashboardPage.page.locator(dashboardPage.divDashboardSiteHealthStatus)
        ).toBeVisible();
        await expect(
          dashboardPage.page.locator(dashboardPage.divNewsletter)
        ).toBeVisible();
        await expect(
          dashboardPage.page.locator(dashboardPage.divAtAGlance)
        ).toBeVisible();
        await expect(
          dashboardPage.page.locator(dashboardPage.divActivity)
        ).toBeVisible();
      });
    }
  );
});
