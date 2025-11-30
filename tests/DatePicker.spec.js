const {test, expect} = require('@playwright/test');

test('Handle DatePicker', async ({page}) => {

    await page.goto('https://testautomationpractice.blogspot.com/');

    // await page.fill('#datepicker', '12/25/2024');

    //date picker

    const year='2026';
    const month='January';
    const date='25';
    await page.locator('#datepicker').click();


    while(true){

        const displayedMonth=await page.locator('.ui-datepicker-month').textContent();
        const displayedYear=await page.locator('.ui-datepicker-year').textContent();    
        if(displayedMonth===month && displayedYear===year){
            break;
        }

        await page.locator('.ui-datepicker-next').click();

    await page.waitForTimeout(5000); // Just to observe the filled date, can be removed later



}})