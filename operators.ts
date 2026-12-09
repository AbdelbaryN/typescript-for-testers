// Arithmatic Operators
const itemPrice = 250;
const qunatity = 4;
const shipping = 50;

const subTotal = itemPrice * qunatity;
const total = subTotal + shipping;
const afterDiscount = total - 100;
const perItem = total / qunatity;
const vat = total * 0.14;

console.log('Sub Total: ' + subTotal);
console.log('Total: ' + total);
console.log('After Discount: ' + afterDiscount);
console.log('Per Item: ' + perItem);
console.log('VAT: ' + vat);

console.log(10 % 3); // 1

console.log(2 ** 3); // 8

console.log(100 + 50 * 2 )

console.log((100 + 50) * 2  )


const priceText = '100';
console.log(priceText + 50); // 10050
console.log(Number(priceText) + 50); // 150

//Assignment Operators
 let passedTest = 0;

 passedTest += 1; // passedTest = passedTest + 1 = 1
 passedTest -= 1; // passedTest = passedTest - 1 = 0
 passedTest *= 2; // passedTest = passedTest * 2 = 0
 passedTest /= 2; // passedTest = passedTest / 2 = 0

let log = 'step 1';
log += ' > step 2'; // log = log + ' > step 2' = 'step 1 > step 2'
console.log(log);

//Comparison Operators

/*

=== value and type
== value only


'200' === 200 // false   200 === 200 -> true
'200' == 200 // true


'Welcome' === 'welcome' -> false
console.log('Welcome'.toLowerCase() === 'welcome'.toLowerCase()); -> True

!== value and type 200 !==400

> greater than 500 > 400
< less than 200 < 300
>= greater than or equal to  500 >= 400
<= less than or equal to  200 <= 300


*/


/*
 * 
 * 
console.log('200' == 200); // true in JavaScript but false in TypeScript with strict mode enabled
console.log('200' === 200); // false 
console.log(0 == false); // true in JavaScript but false in TypeScript with strict mode enabled
console.log(0 === false); // false
 * 
*/


//Logical Operators

/**
 * && - AND
 * || - OR
 * ! - NOT
 */

const isLoggedIn = true;
const isAdmin = false;
const statusCode = 201;

console.log(isLoggedIn && isAdmin); // false
console.log(isLoggedIn || isAdmin); // true
console.log(!isLoggedIn);   // false

const canDeleteUsers = isLoggedIn && isAdmin;
console.log(canDeleteUsers); // false
const isSuccess = statusCode>= 200 && statusCode < 300;
console.log(isSuccess); // true