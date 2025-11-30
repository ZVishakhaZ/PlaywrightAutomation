import {test,expect} from '@playwright/test';
import { after } from 'node:test';


test.beforeAll(async()=>{
    console.log("This is before all tests");
});

test.afterAll(async()=>{
    console.log("This is after all tests");
});

test.beforeEach(async()=>{
    console.log("This is second after all tests");
});

test.afterEach(async()=>{
    console.log("This is second after each tests");
});
test.describe('Grouping Tests2',()=>{
 
    test('Test3',async({page})=>{

    console.log("This is Test3");

});

test('Test4',async({page})=>{
    console.log("This is Test4");

});
});

