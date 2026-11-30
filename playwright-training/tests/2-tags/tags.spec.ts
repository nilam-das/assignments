import { test } from '@playwright/test';

test('Test case 1',{tag : '@smoke'},async({ page })=>{
    console.log("Test case 1 Executed successfully ");

});

test('Test case 2',{tag : '@Sanity'},async({ page })=>{
    console.log("Test case 2 Executed successfully ");

});

test('Test case 3',{tag : '@regression'},async({ page })=>{
    console.log("Test case 3 Executed successfully ");

});

test('Test case 4',{tag : ['@smoke','@Regression']},async({ page })=>{
    console.log("Test case 4 Executed successfully ");

});