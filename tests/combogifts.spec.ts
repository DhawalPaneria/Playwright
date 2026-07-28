import {test, expect} from '../Fixtures/fixtures';
import { ComboGiftsPage } from '@pages/ComboGiftsPage';

test('Get first product name', async({page})=>{

    const comboPage = new ComboGiftsPage(page);
    await comboPage.goto();
    const name = await comboPage.getFirstProductName();
    console.log('Product Name :', name);
    expect(name).not.toBe('');
});