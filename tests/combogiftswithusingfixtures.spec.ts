import { test, expect } from '../Fixtures/fixtures';

test('Get first product using fixture', async ({ comboPage }) => {

  const name = await comboPage.getFirstProductName();
  

  console.log(name);

  expect(name).toBeTruthy();
  
});