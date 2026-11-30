//Array of transaction for storing postive value  for Credit trans and negetive value for Debt trans
const transactions: number[]=[50000,-2000,3000,-15000,-200,-300,4000,-3000];

//Variable to store the count and amount of credit and debit
let totalCredit:number=0;
let totalDebit:number=0;
let totalCreditamount:number=0;
let totalDebitamount:number=0;
let suspiciousamount:number=0;

//Iterate through each transaction in an array
//using for ....of loop
for(const amount of transactions){
    if (amount > 0){
        totalCredit++;
        totalCreditamount += amount;
        //check for suspiciously large credit transaction
        if (amount > 10000){
            console.log(`Suspicious credit transaction with amount: ${amount}`);
            suspiciousamount++;

        
        }
    }else{
         
        totalDebit++;
        totalDebitamount -= amount;
        //check for suspiciously large credit transaction
        if (amount < -10000){
            console.log(`Suspicious debit transaction with amount: ${amount}`);
            suspiciousamount++;

        }
    }
    
}

