
//Below 3 data types from ES6 are also non primitive data type.
//Set is a non premitive datatype,its a collection of unique values,its not allowed duplicate value.
//Map  is a collection of key value pairs
//Date is data type that can store the date and time values.

//Set is a non premitive datatype,its a collection of unique values,its not allowed duplicate value.
//create a new set

let empids = new Set(); //new Set() meaning... its going to create new class with name set

//for storing value in set
empids.add(1234);
empids.add(1235);
empids.add(1890);
console.log(empids);


//Map  is a collection of key value pairs

//Create a map
let empDetails = new Map();

//how to store data in map
empDetails.set("name",'Nilam');
empDetails.set("id",1234);
empDetails.set("VisaStatus",true);
//empDetails.set("name","Nitu") here duplicate keys not allowed
empDetails.set("pin",1234) //here duplicate value can be allowed

//for accessing
console.log(empDetails);

