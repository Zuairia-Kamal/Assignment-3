/**  prblem-1: Divide the assets 2 person */

var area = 100;

if (10^9 >= area > 0){
    var receiveArea = area / 2;
    console.log( receiveArea );
}else{
    console.log( "value Error" );
}

/** problem -2 :Cycle or Laptop or Chocolate */



var money = 10000;  


if (money >= 25000) {
  console.log(" Laptop.");
} else if (money >= 10000) {
  console.log("Cycle.");
} else {
  console.log("Chocolate.");
}

/** Problem -3 :Medicine Planner */


var lastDay = 6;

var day = 1;
var result = "";

while (3 < lastDay <=30) {
  if (day % 3 === 0) {
    result += day +""+ "-"+""+" medicine\n";
  } else {
    result += day +""+ "-"+""+ "-rest\n";
  }
  day++;
}


console.log(result);


/** Problem -4: Delete and Store PDF & DOCX & # */


var fileName = "#secret.txt";  

var action;

if (fileName.startsWith("#")) {
  action = "store";
} else if (fileName.endsWith(".docx") || fileName.endsWith(".pdf")) {
  action = "store";
} else {
  action = "delete";
}

console.log(action);

/** Problem-5: PH Email Generator  */



var student = { name : "zuairia",roll :"1010", department : "cse"}


var email = name + roll + "." + department + "@ph.ac.bd";


console.log( email);

/** Problem-6: Current Salary */


var startingSalary = 30000;
var experience = 30;


var currentSalary = startingSalary;
var year = 1;

while (year <= experience) {
  currentSalary = currentSalary + (currentSalary * 0.05); 
  year++;
}


currentSalary = currentSalary.toFixed(2);

console.log(currentSalary);


