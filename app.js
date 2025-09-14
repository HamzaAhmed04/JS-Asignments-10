// // Q1 
// console.log(new Date());

// // Q2 
// var months = ["January","February","March","April","May","June","July","August","September","October","November","December"];
// var now = new Date();
// alert("Current month: " + months[now.getMonth()]);

// // Q3 
// var days = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
// alert("Today is " + days[now.getDay()]);

// // Q4 
// if(now.getDay() === 0 || now.getDay() === 6){
//     alert("It’s Fun day");
// }

// // Q5 
// if(now.getDate() < 16){
//     alert("First fifteen days of the month");
// } else {
//     alert("Last days of the month");
// }

// // Q6 
// var minutesSince = Math.floor(now.getTime() / (1000 * 60));
// console.log("Minutes since Jan 1, 1970: " + minutesSince);

// // Q7 
// if(now.getHours() < 12){
//     alert("Its AM");
// } else {
//     alert("Its PM");
// }

// // Q8 
// var laterDate = new Date(2020, 11, 31);
// console.log("Later Date: " + laterDate);

// // Q9 
// var ramadanStart = new Date(2015, 5, 18);
// var diff = now - ramadanStart;
// var daysPassed = Math.floor(diff / (1000 * 60 * 60 * 24));
// alert(daysPassed + " days have passed since 1st Ramadan, 2015");

// // Q10 
// var refDate = new Date();
// var begin2015 = new Date(2015, 0, 1);
// var secondsElapsed = Math.floor((refDate - begin2015) / 1000);
// console.log("Seconds elapsed since beginning of 2015: " + secondsElapsed);

// // Q11 
// var currentDate = new Date();
// currentDate.setHours(currentDate.getHours() + 1);
// console.log("Date object an hour ahead: " + currentDate);

// // Q12 
// var hundredYearsBack = new Date();
// hundredYearsBack.setFullYear(hundredYearsBack.getFullYear() - 100);
// alert("Date 100 years back: " + hundredYearsBack);

// // Q13 
// var age = prompt("Enter your age:");
// var birthYear = now.getFullYear() - age;
// alert("Your birth year is " + birthYear);

// Q14 
var months = ["January","February","March","April","May","June","July","August","September","October","November","December"];
var now = new Date();

var customerName = prompt("Enter Customer Name:");
var currentMonth = months[now.getMonth()];
var numberOfUnits = +prompt("Enter number of units:");
var chargesPerUnit = +prompt("Enter charges per unit:");

var netAmountPayable = (numberOfUnits * chargesPerUnit).toFixed(2);
var latePaymentSurcharge = 350;
var grossAmountPayable = (parseFloat(netAmountPayable) + latePaymentSurcharge).toFixed(2);

document.writeln("<h3>K-Electric Bill</h3>");
document.writeln("Customer Name: " + customerName + "<br>");
document.writeln("Month: " + currentMonth + "<br>");
document.writeln("Number of units: " + numberOfUnits + "<br>");
document.writeln("Charges per unit: " + chargesPerUnit + "<br>");
document.writeln("Net Amount Payable (within Due Date): " + netAmountPayable + "<br>");
document.writeln("Late Payment Surcharge: " + latePaymentSurcharge + "<br>");
document.writeln("Gross Amount Payable (after Due Date): " + grossAmountPayable + "<br>");
