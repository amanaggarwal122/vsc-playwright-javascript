const {test, expect} = require('@playwright/test');
const { assert } = require('console');

test('Playwright test theory',async function()
 {
//PLaywright Code will be wriiten inside this
//This treats like one test case
//Mandatory to inport playwright module , to command VS that it is a playwright test

//Java script is Asyncronous : Which means that it will not wait for the previous 
// line to execute before moving to the next line

//If we have 3 line code like 1) Open Web 2)EnterUsername 3)Click on Login
//Execution order could be anything - if may click login first and than web and than username

//Therefore, we use await keyword to make sure that the previous line is 
// executed before moving to the next line    

//YOu can reduce the writing code by changing  function() to ()=> as function is without name 
//and you can define that like this also ()=>

    //({browser}) --> PLaywright Fixture or normal terminology Global Variables

    //browser.newContext() --> This can create a new session or you can inject cookies as parameters


    // Only 4-5 fixtures in Playwright ( one is page, other is browser , )
});

test('First Page Playwright test1',async ({browser})=>
 {

const context = await browser.newContext();
const page = await context.newPage();
await page.goto('https://google.com/');
await expect(page).toHaveTitle('Google');

await page.pause();


 });

 test('Browser Context Playwright test2',async ({page})=>
 {

// This is a test case to open a page and check title and link
// page.goto() is used to open a page in the browser

 await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
console.log(await page.title()); // This will print the title of the page
//await expect(page).toHaveTitle('LoginPage Practise | Rahul Shetty Academy');   

await page.locator('#username').fill('rahulshettyacademy');
await page.locator('#password').fill('learning');   
await page.locator('#signInBtn').click();

await console.log(await page.locator(".card-body a").first().textContent()); // This will print the text content of the element

const allTitles = await page.locator(".card-body a").allTextContents();

console.log(allTitles); // This will print all the text contents of the elements
await expect(page.locator(".card-body a").first()).toHaveText("iphone X");
});

test('UI Control test3',async ({page})=>
 {

// This is a test case to open a page and check title and link
// page.goto() is used to open a page in the browser

 await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
console.log(await page.title()); // This will print the title of the page
//await expect(page).toHaveTitle('LoginPage Practise | Rahul Shetty Academy');   

const username = page.locator('#username');
const password = page.locator('#password');
const dropdown = page.locator('select.form-control');
await dropdown.selectOption('consult');
await page.locator('.radiotextsty').last().click(); // This will click on the button with id okayBtn

await page.pause(); // This will pause the execution of the test case




});

test('@Child windows hadle test4', async ({browser})=>
 {
  const context = await browser.newContext();
   const page = await context.newPage();
    const userName = page.locator('#username');
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const documentLink = page.locator("[href*='documents-request']");
 
    const [newPage]=await Promise.all(
   [
      context.waitForEvent('page'),//listen for any new page pending,rejected,fulfilled
      documentLink.click(),
   
   ])//new page is opened
   
 
   const  text = await newPage.locator(".red").textContent();
    const arrayText = text.split("@")
    const domain =  arrayText[1].split(" ")[0]
    console.log(domain);
    await page.locator("#username").fill(domain);
    console.log(await page.locator("#username").textContent());
 
 })
 