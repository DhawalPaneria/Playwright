import { Page, Locator, expect } from "@playwright/test";
import { BasePage } from "./BasePage";

export class HomePage extends BasePage
{

    readonly currencyDropdown :Locator;
    readonly languageDropdown :Locator;

    constructor(page:Page){
        super(page);
        this.currencyDropdown= page.getByRole('combobox',{name:'Select Currency'});
        this.languageDropdown = page.getByRole('combobox', {name :'Select language'})
    }

    async goto():Promise<void>
    {
        await this.navigate('/');
    }

    async isLoaded(): Promise<void> {
        await expect(this.currencyDropdown).toBeVisible();
    }

    async selectCurrency(currency: 'INR' | 'USD'):Promise<void>
    {
        await this.currencyDropdown.waitFor({state:"visible"});
        await this.currencyDropdown.selectOption({label:currency});
        //await this.page.waitForLoadState('load');       
}
    async verifyCurrency(expected:string):Promise<void>{
        await expect(this.currencyDropdown).toHaveValue(expected);
    }

    async selectLanguage(language: 'සිං' | 'Eng'):Promise<void>
    {
        await this.languageDropdown.waitFor({state:"visible"});
        await this.languageDropdown.selectOption({label:language});
        //await this.page.waitForLoadState('load');       
}
    async verifyLanguage(expected:string):Promise<void>{
        await expect(this.languageDropdown).toHaveValue(expected);
    }

}