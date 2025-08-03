/** Medicine Planner */

var lastDay = 6;
var day = 1;
var result = "";

while (day <= lastDay) {
  if (day % 3 === 0) {
    result += day + " - medicine\n";
  } else {
    result += day + " - rest\n";
  }
  day++;
}

console.log(result);

