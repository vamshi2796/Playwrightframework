import {Locator, Page} from '@playwright/test';

    export class Logintest{
         
        private readonly page:Page;
        private readonly email:Locator;
        private readonly pwd:Locator;
        private readonly submibtn:Locator;

    }
construcutor(page:Page)
{
this.page=page;
this.email=page.email.Locator("//a[@name='email'");
this.pwd=page.email.Locator("//a[@name='email'");
this.submibtn=page.email.Locator("//a[@name='email'");

}

