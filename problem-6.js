/** Current Salary */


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
