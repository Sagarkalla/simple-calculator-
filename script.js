function appendToDisplay (value) { //7
document.getElementById("result").value += value; //
//value = 7; value value+value; "7"+"7" [it will join, it won't add]
}
function clearDisplay() {
document.getElementById("result").value = "";
}
function deleteLast() {
let currentValue = document.getElementById("result").value;
document.getElementById("result").value = currentValue.slice(0, -1);
//slice: "remove the last character from the string."
}
function calculate() {
let expression = document.getElementById("result").value;
try {
document.getElementById("result").value = eval(expression);
//eval: used to evaluate simple mathematical expressions, like "5+3*2".
} catch (error) {
document.getElementById("result").value = "Error";
}
}