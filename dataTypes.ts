let name : string | number = 'Ahmed';
name = 6;

console.log(100+50); // 150

console.log('100' + '50');



// string

const a: string = 'Single quotes';
const b: string = "Double quotes";
const c: string = `Backticks`;

const userId = 42;
const env = 'Staging';

//OLD
const url1 = 'https://' + env + '.myshop.com/users/' + userId; // https://Staging.myshop.com/users/42
console.log(url1);
console.log('**************************************************');
//new
const url2 = `https://${env}.myshop.com/users/${userId}`; // https://Staging.myshop.com/users/42
console.log(url2);

const message = '    Hello World    ';
console.log(message.length); // 19
console.log(message.trim().length); // 11
console.log(message.includes('Hello')); // true
console.log(message.toUpperCase()); // '    HELLO WORLD    '

//Numbers

const statusCode: number = 200;
const price: number = 99.99;
const quantity: number = -10;

console.log(Number('150')); // 150
console.log(Number('EGP 150')); // NaN

console.log(0.1 + 0.2); // 0.30000000000000004
console.log((0.1 + 0.2).toFixed(2)); // 0.30

//Boolean

const isLoggedIn: boolean = true;
const hasDiscount: boolean = false;
const isSuccess: boolean = 200 < 300;
console.log(isSuccess); // true

// Null and Undefined
let token;
console.log(token); // undefined

const user = {name: 'Ahemd', age: '30'};
//console.log(user.address); // undefined'}

let loggedInUser = null;
loggedInUser = 'Ahmed@test.com';

const userFromApi = {
    name: 'Ahmed',
    middleName: null
};

console.log(userFromApi.middleName); // null
//console.log(userFromApi.address); // undefined


//types 
let statusCode1: number = 200;
let responseTime: number | string = 350;
responseTime = 'test';

//typeof

console.log(typeof 'qa'); // string
console.log(typeof 100); // number
console.log(typeof true); // boolean
console.log(typeof undefined); // undefined
console.log(typeof null); // object

//literal types
let browser : 'chromium' | 'firefox' | 'safari' | 'edge';
browser = 'chromium';
//browser = 'chrome'; // Error: Type '"chrome"' is not assignable to type '"chromium" | "firefox" | "safari" | "edge"'.




type Browser = 'chromium' | 'firefox' | 'webkit' | 'edge';
let mainBrowser : Browser = 'chromium';
let backupBrowser : Browser = 'firefox';
let mobileBrowser : Browser = 'webkit';
let secondaryBrowser : Browser = 'edge';

function openBrowser(name: Browser) {
    console.log(`Opening ${name} browser...`);
}

// any and unknown types
let response : any = 'Success';
response = 200;
response = true;

let apiData: unknown = 'hello';
//apiData.toUpperCase(); // Error: Object is of type 'unknown'.

if (typeof apiData === 'string') {
    console.log(apiData.toUpperCase()); // No error
}

//enum
enum testStatus {
    Passed = 'PASSED',
    Failed = 'FAILED',
    Skipped = 'SKIPPED'
}

const result = testStatus.Passed;
console.log(result); // Output: PASSED