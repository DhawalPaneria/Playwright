import {Page, Locator} from "@playwright/test"
import { BasePage } from "./BasePage";

export class ComboGiftsPage{

    readonly page:Page;
    readonly products:Locator;

    constructor(page:Page){
        this.page = page;
        this.products = page.locator('.catalogueV2Repeate > div');
    }
    async goto(){
        await this.page.goto('https://www.kapruka.com/online/combogifts')
    }
    async getFirstProductName():Promise<string>
    {
      const nameLocator =this.page.locator('.catalogueV2heading').first();
      await nameLocator.waitFor({ state: 'visible', timeout: 20000 });
    const name = await nameLocator.textContent();
    return name?.trim() || '';  
    }
}
