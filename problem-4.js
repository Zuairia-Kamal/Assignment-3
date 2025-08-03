/** Delete and Store PDF & DOCX & # */


var fileName = "secret.txt";  

var action;

if (fileName.startsWith("#")) {
  action = "store";
} else if (fileName.endsWith(".docx") || fileName.endsWith(".pdf")) {
  action = "store";
} else {
  action = "delete";
}

console.log(action);
