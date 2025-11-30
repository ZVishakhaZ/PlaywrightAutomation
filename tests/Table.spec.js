const{test,expect}=require('@playwright/test');

test('Handle Table',async({page})=>{ 

    await page.goto('https://testautomationpractice.blogspot.com/');

    const Webtable= await page.locator('#productTable');

    //total number of rows and columns
    // const rows=await Webtable.locator('tbody tr');
    // const rowCount=await rows.count();
    // console.log('Total number of rows:',rowCount);  
    // const columns=await Webtable.locator('thead tr th');
    // const columnCount=await columns.count();
    // console.log('Total number of columns:',columnCount);

    // ...existing code...
// total number of rows and columns
// const rows = Webtable.locator('tbody tr');
// const rowCount = await rows.count();
// console.log('Total number of rows:', rowCount);

// const columns = Webtable.locator('thead tr th');
// const columnCount = await columns.count();
// console.log('Total number of columns:', columnCount);
// // ...existing code...

const columns =  Webtable.locator('thead tr th');
console.log('Total number of columns:', await columns.count());
expect(await columns.count()).toBe(4

// const rows = Webtable.locator('tbody tr');
// console.log('Total number of rows:', await rows.count());

expect(await rows.count()).toBe(5);
);




});