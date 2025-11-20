import { APiUtils } from "../../APIutils";
const { test, expect, request } = require('@playwright/test');
const loginPayLoad = { userEmail: "anshika@gmail.com", userPassword: "Iamking@000" };
const orderPayLoad = {orders:[{country:"Barbados",productOrderedId:"67a8df1ac0d3e6622a297ccb"}]};
let response;
test.beforeAll(async () => {
   // Login API to the application
   const apiContext = await request.newContext();
   const apiUtils = new APiUtils(apiContext, loginPayLoad);
   response = await apiUtils.createOrder(orderPayLoad)

})



test("Place the order", async ({ page }) => {
   // Navigate to the application
   page.addInitScript(value => {
      window.localStorage.setItem('token', value);
   }, response.token);

   await page.goto("https://rahulshettyacademy.com/client");
   await page.locator("[routerlink='/dashboard/myorders']").click();
   await page.locator("tbody").waitFor();
   const rows = await page.locator("tbody tr");

   for (let i = 0; i < await rows.count(); ++i) {
      const rowOrderId = await rows.nth(i).locator("th").textContent();
      if (response.orderId.includes(rowOrderId)) {  // Fix: Corrected `include` to `includes`
         await rows.nth(i).locator("button").first().click();
         break;
      }
   }

   const orderIdDetails = await page.locator(".col-text").textContent();
   await page.pause();
   expect(response.orderId.includes(orderIdDetails)).toBeTruthy();  // Fix: Corrected assertion
});

