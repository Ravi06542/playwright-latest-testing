import {test, expect} from '@playwright/test';
test ('Open Google and Check Title', async({page})=>{
    await page.goto('http://127.0.0.1:5500/index.html');
    await expect (page).toHaveTitle(/My Custiom Page/);
})