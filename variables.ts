/*
const baseUrl = "https://dev.myshop.com";
console.log('Opening ' + baseUrl + '/login');
console.log('Opening ' + baseUrl + '/cart');
console.log('Opening ' + baseUrl + '/checkout');
*/

/*
java

int retries =3;
double price = 10.5;
String name = "John";
boolean isActive = true;
-----------------------------------
TypeScript
let retries = 3;     let retires: number = 3;
let price = 10.5;    let price: number = 10.5;
let name = "John";   let name: string = "John";
let isActive = true; let isActive: boolean = true;
*/

const baseurl = "https://dev.myshop.com";
const defaultTimeout = 30000;
const adminEmail = 'admin@test.com';

//baseurl = https://staging.myshop.com; // Error: Cannot assign to 'baseurl' because it is a constant.

const browserName = 'Chrome';


//let


let retryCount = 0;
retryCount = retryCount + 1; // OK: reassigning a variable declared with let = 1
retryCount++; // OK: reassigning a variable declared with let = 2
console.log('Retry count: ' + retryCount);

let testStatus = 'pending';
testStatus = 'running'; // OK: reassigning a variable declared with let
testStatus = 'passed'; // OK: reassigning a variable declared with let
console.log('Test status: ' + testStatus);


//var

var user = 'admin';
var user = 'guest';

let tester = 'admin';
//let tester = 'guest'; // Error: Cannot redeclare block-scoped variable 'tester'.

 // OK: variable hoisting allows this declaration to be used before it is defined
// البلوك هو اي كود بين قوسين

const baseUrl = "https://dev.myshop.com";

if(true) {
    const loginPath = '/login'; // OK: block-scoped variable can be used within the block
    console.log('Opening ' + baseUrl + loginPath);
}


let a = 5;
console.log(a++)// a = a+1
console.log(a)

let b = 5;
console.log(++b)// b = b+1
console.log(b)


const testUser = {
    email: 'qa@test.com',
    role: 'tester'
};

testUser.role = 'developer'; // OK: modifying a property of a constant object

//testUser = {email: 'qa@test.com', role: 'developer'}; // Error: Cannot reassign a constant variable

/* 


*/