const{test,expect}=require('@playwright/test');

test('Handle Checkbox',async({page})=>{
await page.goto('https://testautomationpractice.blogspot.com/');  

//await page.locator("#country").selectOption({label: 'India'});

// // await page.locator('#sunday').selectOption({value: 'germany'});
// // await page.locator('#sunday').selectOption({value: 'germany'});
// // select by value
// // await page.locator('#country').selectOption({ value: 'germany' });

// // or select by label
// await page.locator('#country').selectOption({ label: 'India' });
// await page.locator('.dropdown-toggle').click();               // open dropdown
// await page.locator('text=Germany').click();                  // click option by text
// // or use nth/specific locator matching option elements

// await page.locator('#country').selectOption({index:2});
// await page.waitForTimeout(5000);

// await page.locator('#country','India');

//  const options= await page.locator('#country option');

//  await expect(options).toHaveCount(10);

// const options= await page.$$('#country option')

// console.log("Number of Options: ",options.length)

// await expect(options.length).toBe(10);

// const content = await page.locator('#country').textContent();
// console.log(content);
// const value= await expect(content.includes('India')).toBeTruthy();
// console.log(value);

// const options= await page.$$('#country option');

// let status= false
// for(const option of options){
//     let value= await option.textContent();
//     if(value.includes('France'))
//         {
//             status= true;
//             break;
//         }
// }
// expect (status).toBeTruthy();

const options= await page.$$('#country option');


for(const option of options){
    let value= await option.textContent();
    if(value.includes('France'))
        {
            await page.selectOption('#country', value); 
            break;
        }
}



})
