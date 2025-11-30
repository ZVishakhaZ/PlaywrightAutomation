const {test, expect} = require('@playwright/test');

// test ('test1', async ({page})=>{
// console.log("This is test1.");
// })

// test.only('test2', async ({page})=>{
// console.log("This is test2.");
// })
// test ('test3', async ({page})=>{
// console.log("This is test3.");
// })

// // test.skip('test4', async ({page})=>{
// // console.log("This is test4.");
// // })
// test('test4', async ({page,browserName})=>{
// console.log("This is test4.");
// if(browserName==='chromium'){
//     {
//         test.skip
//     }
// }
// })

// test('test6', async ({page})=>{

//     test.fixme();
//     console.log("This is test6.");
//     })

// test.only('test7', async ({page})=>{
// console.log("This is test7.");
// })

// test ('test8', async ({page})=>{
//     test.fail();
//     expect(1).toBe(2);
// console.log("This is test8.");
// })

// test('test4', async ({page,browserName})=>{
// console.log("This is test4.");
// if(browserName==='chromium'){
//     {
//         test.fail();
//     }
// }})

test('test9', async ({page})=>{
    test.slow();
    console.log("This is test10.");
    await page.goto("https://www.primevideo.com/region/eu/offers/nonprimehomepage/ref=dv_web_force_root");
    })