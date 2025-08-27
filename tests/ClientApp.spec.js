

const {test, expect} = require('@playwright/test');
const { assert } = require('console');

test.only('Client App Test1',async ({page})=>
 {

// This is a test case to open a page and check title and link
// page.goto() is used to open a page in the browser

 await page.goto('https://rahulshettyacademy.com/client/');
console.log(await page.title()); // This will print the title of the page
//await expect(page).toHaveTitle('LoginPage Practise | Rahul Shetty Academy');   

await page.locator('#userEmail').fill('test@amantest.com');
await page.locator('#userPassword').fill('Test@123');   
await page.locator("[value='Login']").click();
await page.waitForLoadState('networkidle');

//await console.log(await page.locator(".card-body a").first().textContent()); // This will print the text content of the element
const allProducts = page.locator(".card-body");
const allTitles = await page.locator(".card-body b").allTextContents();

console.log(allTitles); // This will print all the text contents of the elements
//await expect(page.locator(".card-body b").first().click());
const count = await allProducts.count();
for(let i = 0; i < count; i++) 
    {
  const product = allProducts.nth(i);
  const productTitle = await product.locator("b").textContent();
  console.log("inside for loop : " + productTitle);
  if(productTitle === "ADIDAS ORIGINAL")
  {

  console.log(`Product ${i + 1}: ${productTitle}`);
    await product.locator("text=Add To Cart").click();
    break;
  }
}

await page.locator("[routerlink*='cart']").click();
await page.waitForLoadState('networkidle');

const cartCount = await page.locator(".cartSection h3").count();
console.log("Cart Count: " + cartCount);

await expect(page.locator(".cartSection h3")).toHaveText("ADIDAS ORIGINAL");

await page.locator("text=Checkout").click();
await page.locator("[placeholder='Select Country']").click();   
await page.locator("[placeholder='Select Country']").type("India", { delay: 100 });

 const dropdown = page.locator(".ta-results");
   await dropdown.waitFor();
   const optionsCount = await dropdown.locator("button").count();
   for (let i = 0; i < optionsCount; ++i) {
      const text = await dropdown.locator("button").nth(i).textContent();
      if (text === " India") {
         await dropdown.locator("button").nth(i).click();
         break;
      }
   }

await page.pause(); // This will pause the execution of the test case
await page.locator(".action__submit").click();
await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");

await page.pause(); // This will pause the execution of the test case

const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
   console.log("Order ID for the Order is  :  " +orderId);
});