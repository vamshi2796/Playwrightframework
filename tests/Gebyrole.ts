import {test,expect, chromium, Browser, BrowserContext, Page} from '@playwright/test';

test("browsercontext",async()=>{
   var  browser:Browser =await chromium.launch({headless:false,channel:'chrome'});
   var contecxt1:BrowserContext=await browser.newContext();
   var contecxt2:BrowserContext=await browser.newContext();
  var page1:Page=await contecxt1.newPage();
   var page2:Page=await contecxt2.newPage();

   await page1.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/login");
  var title1:String= await page1.title();
  console.log(title1);


   await page2.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/login");
   var title2:String= await page2.title();
   console.log(title2);


   





});
test("test",async({})=>{
    var  browser:Browser =await chromium.launch({headless:false,channel:'chrome'});
    let page:Page=await browser.newPage();
    const url='https://naveenautomationlabs.com/opencart/index.php?route=account/register';
    await page.goto(url);
    await page.getByRole("textbox",{name:'First Name'}).fill('krishna');
    await page.getByRole("textbox",{name:'Last Name'}).fill('iskcon');
   let title=await page.title();
   console.log(title);

});