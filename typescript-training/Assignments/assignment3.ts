//create array to store the name of student
const studentName: string[]= ['Nilam','Rohan','Sima'];

//create array to store the mark of the student:
const studentMArk: number[]=[75,60,89];

//Variable to store total marks for average calculation
let total:number= 0;

//create a new array to store updated mark 
let updatedMark: number[]=[];

//Print heading before displaying updated mark
console.log("Updated MArk");

for(let i:number= 0;i< studentMArk.length;i++){
    //Add 10 mark for each student without modifying original arry
    updatedMark[i]= studentMArk[i]! + 10;

    //add updated mark to total

    total +=updatedMark[i]!;

    //print student name with upadted mark
    console.log(`${studentName[i]}:${updatedMark[i]}`);

}
//Calculate average marks
const average:number = total /updatedMark.length;

console.log(`Average marks :${average}`);

