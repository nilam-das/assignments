function evaluateLoan(
    customerName:string,
    creditScore:number,
    income:number,
    isEmployeed:boolean,
    debtToIncomeRatio:number
):void{
    console.log("Loan Evaluation Result for: "+customerName);

    //step 1 : check the credit score
    if (creditScore >750){
        // If credit score is above 750, the loan is automatically approved
        console.log("Loan approved: Excelllent Crdit score");

    }
    else if(creditScore >= 650){
        // If credit score is between 650 and 750, further checks are needed
        // Step 2: Check income

        if(income >= 50000){
            // If income is at least $50,000, check employment status
            if(isEmployeed){
                // Step 3: Check debt-to-income ratio
                if(debtToIncomeRatio < 40.0){
                    // If DTI ratio is less than 40%, approve the loan
                     console.log("Loan Approved: Meets all criteria.");
                }
                else{
                    // If DTI is 40% or greater, deny the loan
                    console.log("loan denied..Debt-to-Income ratio is too high.")
                }
               
            }else{
                // If the customer is unemployed, deny the loan
                console.log("Loan Denied..");
            }
        }else{
            
            // If income is less than $50,000, deny the loan
            console.log("Loan denied...Income is less than required");
        }


    }else{
        //If credit score is below 650, deny the loan
        console.log("Loan Denied..Credit score is too loo");
    }
}

//calling function and providing values for the parameters
evaluateLoan("Nilam",720,56000,true,35.0);

