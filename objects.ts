//Objects

const user1Email = 'hafsa@test.com';
const user1Password = 'Hafsa@123';
const user1Role = 'Admin';
const user2Email = 'Ali@test.com'
const user2Password = 'Ali@123'
const user2Role = 'Customer';

const testUser = {
    email: 'hafsa@test.com',
    password: 'Hafsa@123',
    role: 'Admin',
    age: 29,
    isVerified: true,
}
//Destructuring
const email1 = testUser.email;
const password1 = testUser.password;

const {email, password} = testUser;
console.log(email, password);

testUser.age = 26;

console.log(testUser.email);
console.log(testUser.role);
console.log(testUser.age);

const order ={
    id: 'ORD-001',
    customer: { name: 'Abdelbary', city: 'Cairo'},
    items: [
        {name: 'Laptop', price: 40000, qty: 1},
        {name: 'Mouse', price: 500, qty: 2},
    ],
    discountCode: null,
};

console.log(order.customer.city);
console.log(order.items[1].name);
console.log(order.items.length);


type Product = {
    name: string;
    price: number;
    inStock: boolean;
};

const mouse: Product = {name: 'Mouse', price: 500, inStock: true};
console.log(mouse)