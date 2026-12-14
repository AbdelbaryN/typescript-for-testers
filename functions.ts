console.log('go to /sign-in');
console.log('fill email: admin@test.com');
console.log('click login');

console.log('go to /login');
console.log('fill email: user@test.com');
console.log('click login');

console.log('go to /login');
console.log('fill email: guest@test.com');
console.log('click login');

function login(email: string): void{
    console.log('go to /login');
    console.log(`fill email: ${email}`);
    console.log('click login');
}

login('admin@test.com');
login('user@test.com');
login('guest@test.com');


function calculateTotal(price: number, quantity: number): number{
    return price * quantity;
}

const expectedTotal = calculateTotal(300, 3);
console.log(expectedTotal)

function isValidEmail(email: string): boolean{
    return email.includes('@') && email.includes('.');
}

console.log(isValidEmail('qa@test.com'));
console.log(isValidEmail('qa-test.com'));

function openurl(url: string, browser: string = 'chromium', timeout?:number):void{
    console.log(`opening ${url} on ${browser}`);
    if(timeout !== undefined){
        console.log(`Timeout: ${timeout}ms`);
    }
}

openurl('/login');
openurl('/login', 'firefox');
openurl('/login', 'webkit', 5000);

//arrow function

function add(a:number, b:number): number{
    return a + b;
}

const add1= (a:number, b:number): number => {
    return a + b;
}

const add2= (a:number, b:number): number =>  a + b;


//callback

const sayHi = () => {
    console.log('Hi');
};

sayHi();

function runTest(testName: string, testBody: ()=> void): void{
    console.log(`start ${testName}`);
    testBody();
    console.log(`End ${testName}`);
}

runTest('Checkout flow', ()=>{
    console.log('adding item to cart');
})