//additional annotations method: whenever we want to debugg the code or manage the failure testcases
//those are:
//test.only()
//test.skip()
//test.fixme()
//test.fail()
//test.slow()==>can increase the wait time 

//let get use above methods one by one

import { test,expect } from '@playwright/test';

test.skip('Test case1',async({ page }) => {
    expect(1).toBe(1);
console.log("test case1 executed successfully");
});

test('Test case2',async({ page }) => {
    test.slow()
    await new Promise(resolve => setTimeout(resolve,42000));
console.log("test case2 executed successfully");
});

test('Test case3',async({ page }) => {
console.log("test case3 executed successfully");
});
