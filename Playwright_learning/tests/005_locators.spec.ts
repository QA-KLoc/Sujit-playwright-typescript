import { test, expect } from '@playwright/test';

test("locators", async({page}) => {
    await page.goto("https://sdetqa.vercel.app/pw-locators-demo-app");



    //getByRole
    /*const reportLink = page.getByRole("link", {name:"Reports"});
    await expect(reportLink).toBeVisible();

    const checkboxTick = page.getByRole("checkbox", {name: " Subscribe to newsletter"});
    await checkboxTick.click();

    const radioTick = page.getByRole("radio", {name: " Free Plan"});
    await expect(radioTick).toBeVisible();
    await radioTick.click();*/


    //getByText()
    /*const welcometext = page.getByText("Welcome, John! 👋");
    await expect(welcometext).toBeVisible();

    const fruit = page.getByText("You have 3 pending tasks and 12 passing tests today.");
    await expect(fruit).toBeVisible();*/


    //getByLabel
    /*const firstName = page.getByLabel("First Name");
    await firstName.fill("Sujit");

    const lastName = page.getByLabel("Last Name");
    await lastName.fill("Lohar");*/


    //getByPlaceholder
    /*const search = page.getByPlaceholder("Search tests...");
    await expect(search).toBeVisible();
    await search.fill("Placeholder");

    const pasteScript = page.getByPlaceholder("Paste your test script here...");
    await expect(pasteScript).toBeVisible();
    await pasteScript.fill("i'm the script");*/


    //getByAltText
    /*const logo = page.getByAltText("Playwright logo");
    await expect(logo).toBeVisible();

    const redApple = page.getByAltText("Red apple fruit");
    await expect(redApple).toBeVisible();*/


    //getByTitle
    /*const totalTitle = page.getByTitle("Total test runs");
    await expect(totalTitle).toBeVisible();
    await expect(totalTitle).toHaveText("4,821Total Runs");
    await expect(totalTitle).toContainText("Total Runs");

    const unitTestTitle = page.getByTitle("Unit test coverage percentage");
    await expect(unitTestTitle).toHaveText("Unit Tests");*/


    //getByTestId
    const selectPlanButton = page.getByTestId("add-to-cart-pro");
    await expect(selectPlanButton).toBeVisible();
    await selectPlanButton.click();

    const contactSales = page.getByTestId("add-to-cart-enterprise");
    await expect(contactSales).toBeVisible();
    await contactSales.click();
})