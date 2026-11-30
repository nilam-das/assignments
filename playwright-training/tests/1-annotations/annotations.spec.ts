import { test } from  '@playwright/test';

//independent test case
test('Independent test case', async({ page }) => {
    console.log("this is an independent test case example");

});

//for group of test cases to execute at a time
test.describe('group1',() =>{
    test('group1 - Test1',async({page}) =>{
        console.log("this is group1 -Test1");

    });
    test('group1 - Test2',async({page}) =>{
        console.log("this is group1 -Test2");
    });
});

test.describe('group2',() =>{
    test('group2 - Test1',async({page}) =>{
        console.log("this is group2 -Test1");

    });
    test('group2 - Test2',async({page}) =>{
        console.log("this is group2 -Test2");
    });
});