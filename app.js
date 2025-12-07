var num1 = 10;
var num2 = 15;

var sum = num1 + num2;

alert("sum of 10 + 15 is" + "  " + sum);

var num1 = 15;
var num2 = 10;

var sum = num1 - num2;

alert("sum of 15 - 10 is" + "  " + sum);

var num1 = 15;
var num2 = 10;

var sum = num1 * num2;

alert("sum of 15 * 10" + "  " + sum);

var num1 = 20;
var num2 = 5;

var sum = num1 / num2;

alert("sum of 20 / 5  is" + "  " + sum);

var num;
num = 5;
num + num++;
var num = num + 7;
var num = --num;
var sum = num / 3;
document.write(sum);

var ticketprice = 1200;
var sum = ticketprice * 4;
document.write(" <br>  the cost of 5 tickets is " + " " + sum);

document.write("<h1>Table </h1> ");

var table = 4 * 1;
document.write("<br>" + "4 * 1 =" + table);
var table = 4 * 2;
document.write("<br>" + "4 * 2 =" + table);
var table = 4 * 3;
document.write("<br>" + "4 * 3 =" + table);
var table = 4 * 4;
document.write("<br>" + "4 * 4 =" + table);
var table = 4 * 5;
document.write("<br>" + "4 * 5 =" + table);
var table = 4 * 6;
document.write("<br>" + "4 * 6 =" + table);
var table = 4 * 7;
document.write("<br>" + "4 * 7 =" + table);
var table = 4 * 8;
document.write("<br>" + "4 * 8 =" + table);
var table = 4 * 9;
document.write("<br>" + "4 * 9 =" + table);
var table = 4 * 10;
document.write("<br>" + "4 * 10 =" + table);

// Step 1: Variables declare aur initialize karna
var priceItem1 = 500; // Item 1 ki price
var priceItem2 = 300; // Item 2 ki price
var quantityItem1 = 2; // Item 1 ka quantity
var quantityItem2 = 4; // Item 2 ka quantity
var shippingCharges = 200; // Shipping charges

// Step 2: Total cost calculate karna
var totalCost =
  priceItem1 * quantityItem1 + priceItem2 * quantityItem2 + shippingCharges;

// Step 3: Receipt show karna
document.write("<h2>Shopping Cart Receipt</h2>");
document.write("Price of item 1: " + priceItem1 + " PKR<br>");
document.write("Quantity of item 1: " + quantityItem1 + "<br>");
document.write("Price of item 2: " + priceItem2 + " PKR<br>");
document.write("Quantity of item 2: " + quantityItem2 + "<br>");
document.write("Shipping Charges: " + shippingCharges + " PKR<br><br>");
document.write("<b>Total Cost: " + totalCost + " PKR</b>");

// Step 1: Variables declare aur initialize karna
var totalMarks = 500; // Total marks
var marksObtained = 420; // Student ne kitne marks liye

// Step 2: Percentage calculate karna
var percentage = (marksObtained / totalMarks) * 100;

// Step 3: Result show karna
document.write("<h2>Student Result</h2>");
document.write("Total Marks: " + totalMarks + "<br>");
document.write("Marks Obtained: " + marksObtained + "<br>");
document.write("Percentage: " + percentage + "%");

// curency converting

var usdollar1 = 105;
var wehavedollar = 10;
var sum1 = usdollar1 * wehavedollar;
var riyal1 = 40;
var wehaveriyal = 15;
var sum2 = riyal1 * wehaveriyal;
var totalsum = sum1 + sum2;
document.write(" <br>  we have currency in pak =" + " " + totalsum);

// Step 1: Variable initialize karna
var num = 10; // koi bhi number

// Step 2: Arithmetic operations in single expression
var result = ((num + 5) * 10) / 2;

// Step 3: Result show karna
document.write(" <br> The final result is: " + result);

// Step 1: Current year store karna
var currentYear = 2025; // Example: 2025

// Step 2: Birth year store karna
var birthYear = 2005; // Example: 2005

// Step 3: 2 possible ages calculate karna
var age1 = currentYear - birthYear;
var age2 = age1 - 1;

// Step 4: Result show karna
document.write(" <br> They are either " + age2 + " or " + age1 + " years old.");

// Step 1: Radius store karna
var radius = 7; // Example radius

// Step 2: Circumference calculate karna
var pi = 3.142;
var circumference = 2 * pi * radius;

// Step 3: Area calculate karna
var area = pi * radius * radius;

// Step 4: Result show karna with headings
document.write("<h2>Geometrizer: Properties of a Circle</h2>");
document.write("Radius of the circle: " + radius + "<br>");
document.write("The circumference is: " + circumference + "<br>");
document.write("The area is: " + area + "<br>");

// Step 1: Variable me number store karna
var num = 10; // Example number

// Step 2: Required arithmetic operations
var resultAdd = num + 5; // Add 5
var resultMultiply = resultAdd * 2; // Multiply by 2
var resultDivide = resultMultiply / 3; // Divide by 3

// Step 3: Result show karna in browser
document.write("<h2>Arithmetic Operations Result</h2>");
document.write("Original number: " + num + "<br>");
document.write("After adding 5: " + resultAdd + "<br>");
document.write("After multiplying by 2: " + resultMultiply + "<br>");
document.write("After dividing by 3: " + resultDivide + "<br>");

var a = 2,
  b = 1;
var result = --a - --b + ++b + b--;

document.write(" <br> a = " + a + "<br>");
document.write("b = " + b + "<br>");
document.write("result = " + result + "<br>");

// Step 1: Variables declare aur initialize karna
var favoriteSnack = "Chips"; // Apna favorite snack
var currentAge = 20; // Current age
var maxAge = 70; // Maximum age
var amountPerDay = 3; // Snack per day

// Step 2: Total snacks calculate karna
var yearsRemaining = maxAge - currentAge;
var totalSnacks = yearsRemaining * 365 * amountPerDay; // 365 days per year

// Step 3: Result show karna with heading
document.write("<h2>Lifetime Supply Calculator</h2>");
document.write("Favorite Snack: " + favoriteSnack + "<br>");
document.write("Current Age: " + currentAge + "<br>");
document.write("Estimated Maximum Age: " + maxAge + "<br>");
document.write("Amount per Day: " + amountPerDay + "<br><br>");
document.write(
  "You will need " +
    totalSnacks +
    " " +
    favoriteSnack +
    " to last you until the ripe old age of " +
    maxAge +
    "."
);
