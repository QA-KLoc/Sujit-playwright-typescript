import {test, expect} from '@playwright/test';

//Hooks
//before
test.beforeEach(async({page})=>{
    await page.goto("https://sdetqa.vercel.app/filters_practice");
})

//after
test.afterEach(async({page})=>{
    await page.close();
})

//find items with out of stock
test("OOS",async({page})=>{
    const OOSCount = page
    .getByRole("listitem")
    .filter({hasText: "Out of stock"})

    await expect(OOSCount).toHaveCount(2);
})


//Count all elements with test ids
test("testid count", async({page})=>{
    const testIdElement = page.locator("[data-testid]");
    await expect(testIdElement).toHaveCount(5);
})

//Count "Say hello" buttons for John
test("helloJohn", async({page})=>{
    const hellomsg = page
    .getByRole("listitem")
    .filter({hasText: "John"})
    .getByRole("button", {name: "Say hello"});

    await expect(hellomsg).toHaveCount(1);
})

// Count "Say goodbye" buttons for Mary
test("goodbye Mary",async({page})=>{
    const goodbyemsg = page.getByRole("listitem")
    .filter({hasText: "Mary"})
    .getByRole("button", {name: "Say goodbye"});

    await expect(goodbyemsg).toHaveCount(1);
})

//Count all buttons for John
test("john Buttons", async({page})=>{
    const buttons = page
    .getByRole("listitem")
    .filter({hasText: "John"})
    .getByRole("button");

    await expect(buttons).toHaveCount(2);
})

//Find "Unsubscribe" button
test("unsubscribe buttons", async({page})=>{
    const unsubscribebtn = page.getByTitle("Unsubscribe", {exact: true});
    await expect(unsubscribebtn).toHaveCount(1);
    console.log("Unsubscribe button: ", await unsubscribebtn.count());
})

//Find "details" button for pending tasks
test("pending detail button", async({page})=>{
    const pendingbtn = page
    .getByRole("listitem")
    .filter({hasText: "pending"})
    .getByRole("button", {name: "details"});
    await expect(pendingbtn).toHaveCount(1);
})

//Count tasks with "done" status
test("count done tasks", async({page})=>{
    const donetasks = page.getByRole("listitem")
    .filter({hasText: "done"})
    console.log("Done tasks: ", await donetasks.count());
    await expect(donetasks).toHaveCount(2);
})

//Find tasks not marked "done"
test("not done", async({page})=>{
    const notDone = page
    .locator(".card").nth(5)
    .getByRole("listitem")
    .filter({hasNotText: "done"});
    console.log("Not done tasks", await notDone.count());
})

//Verify Product 2 button
test("product 2 button", async({page})=>{
    const product2 = page
    .getByRole("listitem")
    .filter({hasText: "Product 2"})
    .getByRole("button", {name: "Add to cart"});
    await expect(product2).toBeVisible();
})