import {test,expect, chromium, Browser, BrowserContext, Page, Locator, FrameLocator} from '@playwright/test';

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

//textbox,radio button
test("@smoke test",async({})=>{
    var  browser:Browser =await chromium.launch({headless:false,channel:'chrome'});
    let page:Page=await browser.newPage();
    const url='https://naveenautomationlabs.com/opencart/index.php?route=account/register';
    await page.goto(url);
    await page.getByRole("textbox",{name:'First Name'}).fill('krishna');
    await page.getByRole("textbox",{name:'Last Name'}).fill('iskcon');
     let title=await page.title();
   console.log(title);
   await page.waitForTimeout(3000);

    await page.getByRole("radio",{name:'Yes'}).click();
    //await page.getByRole("link",{name:'Newsletter'}).click();
    await page.locator("//div[@class='list-group']/a[text()='Newsletter']").click();
   let Newslettertitle=await page.title();
   console.log(Newslettertitle);

});

//findelements
test("test2",async({})=>{
    var  browser:Browser =await chromium.launch({headless:false,channel:'chrome'});
    let page:Page=await browser.newPage();
    const url='https://naveenautomationlabs.com/opencart/index.php?route=account/register';
    await page.goto(url);
    let dpvalues: Locator[]=await page.locator("//footer//a").all();
    for(let e of dpvalues){
      console.log(await e.innerText());
    }
    let dpvalues1: String[]=await page.locator("//footer//a").allInnerTexts();
    
    console.log(dpvalues1.length);
    for(let ele of dpvalues1){
      console.log(ele);
    }

let links:Locator[]=await page.locator("//a").all();
console.log(links.length);



});
//webtable and checkbox
test("test3",async({})=>{
    var  browser:Browser =await chromium.launch({headless:false,channel:'chrome'});
    let page:Page=await browser.newPage();
    const url='https://naveenautomationlabs.com/opencart/ui/webtable.html';
    await page.goto(url);
   let cb:Locator[]=await page.locator('td input[type="checkbox"]').all();
   for(let ele of cb){
    await ele.check();
    
   }
   await page.waitForTimeout(2000);
     for(let ele1 of cb){
    await ele1.uncheck();
    
   }
   await page.waitForTimeout(2000);

    // await page.locator('td input[type="checkbox"]').uncheck();
   let val:boolean=await page.locator('td input[type="checkbox"]').first().isChecked();
    console.log(val);




});
//select dropdown
test("test4",async({})=>{
    var  browser:Browser =await chromium.launch({headless:false,channel:'chrome'});
    let page:Page=await browser.newPage();
    const url='https://naveenautomationlabs.com/opencart/ui/selectdropdowns.html';
    await page.goto(url);
   let country=page.locator("//select[@id='country']");
   await country.selectOption("au");
   
   let experience=page.locator("//select[@id='experience']");
   await experience.selectOption({label:'Expert (9+ years)'});
    let expval:String=await experience.inputValue();
   console.log(expval);

    
   let industry=page.locator("//select[@id='industry']");
   await industry.selectOption({index:3});
   let indval:String=await industry.inputValue();
   console.log(indval);


});

//unselect dropdown
test("test5",async({})=>{
    var  browser:Browser =await chromium.launch({headless:false,channel:'chrome'});
    let page:Page=await browser.newPage();
    const url='https://naveenautomationlabs.com/opencart/ui/dropdowns.html';
    await page.goto(url);
   let dp= page.locator("//label[text()='Programming Language']/following-sibling::div//span");
   await dp.click();
   await page.locator("//div[text()='Java']").click();
   
  
   let expval:String=await dp.innerText();
   console.log(expval);

   
 
    
 


});

//frames
test("test6",async({page})=>{
    // var  browser:Browser =await chromium.launch({headless:false,channel:'chrome'});
    // let page:Page=await browser.newPage();
    const url='https://selectorshub.com/iframe-scenario/';
    await page.goto(url);
    console.log(page.frames().length);

   let ff:FrameLocator=   page.frameLocator("(//iframe[@id='pact1'])[1]");
   let ff2:FrameLocator=  ff.frameLocator("(//iframe[@id='pact2'])[1]");
   let ff3:FrameLocator=  ff2.frameLocator("(//iframe[@id='pact3'])[1]");
   
  await ff.locator("//input[@id='inp_val']").fill('testing');
 await ff2.locator("//input[@id='jex']").fill('selenium testing');
 await ff3.locator("//input[@id='glaf']").fill('playwright testing');
 await page.locator("(//a//span[@class='e-n-menu-title-text'])[last()]").click();
 console.log(page.frames().length);

 
});

//Hover
test("test7",async({page})=>{
    //var  browser:Browser =await chromium.launch({headless:false,channel:'chrome'});
    //let page:Page=await browser.newPage();
    const url='https://naveenautomationlabs.com/opencart/index.php?route=account/register';
    await page.goto(url);
    await page.locator("//a[text()='MP3 Players']").hover();
    await page.locator("//a[text()='test 15 (0)']").click();
    await page.waitForTimeout(2000);
   
   let he:String=await page.locator("//h2[text()='test 15']").innerText();
   console.log(he);
     
});

//dragTo - draganddrop from source
//source.dragTo(target)
//click({button:'right'}) right/contex click
//doubleclick - dblclick()

//windowshandle
test("test8",async({})=>{
    var  browser:Browser =await chromium.launch({headless:false,channel:'chrome'});
   let bc=await browser.newContext();
   

    let page:Page=await bc.newPage();
    const url='https://demo.automationtesting.in/Windows.html';
    await page.goto(url);
    let pt:String=await page.title();
  //   //await page.locator("//a[text()='MP3 Players']").hover();
  await page.locator("//a[text()='Open New Tabbed Windows ']").click();
  //   await page.waitForTimeout(3000);
   
  //  let [newtab]=await Promise.all([
  //   page.waitForEvent('popup'),
  //   page.locator("//a/button[@class='btn btn-info']").click(),
  //  ]);
  //  newtab.url();
  //  console.log(await newtab.title)
  //  await page.waitForTimeout(2000);
  //  page.bringToFront();
  //  console.log(await page.title)
  await page.locator("//a/button[@class='btn btn-info']").scrollIntoViewIfNeeded();
  await page.locator("//a/button[@class='btn btn-info']").click();

  
  await page.waitForTimeout(3000)
  let allpages:Page[]=await bc.pages();
  console.log(allpages.length)
  for(let e of allpages){
    
    if(await e.title() !=pt){
      console.log(await e.title());
     await page.waitForTimeout(3000);
      e.close();
      
    }
  }
  page.bringToFront();

     
});

//ctrl+shift+p for relolad in visual studio