/**
 * if(condition){
 * // do something
 * }
 * 
 */

const responseTime = 200;

if(responseTime > 300){
    console.log('Response time is too long');
}else{
    console.log('Response time is acceptable');
}

const statusCode: number = 300;

if(statusCode >= 200 && statusCode <= 300){
    console.log('Request was successful');
}else if(statusCode >= 400 && statusCode < 500){
    console.log('check the request');
}else if (statusCode >= 500){
    console.log('server error');
}else{
    console.log('unexpected status');
}

//nested if

const isLoggedIn = true;
const role = 'admin';

if(isLoggedIn){
    if(role === 'admin'){
        console.log('hello admin');
    }
}

if(isLoggedIn && role === 'admin'){
    console.log('hello admin');
}


// Switch

const env: string = 'dev';
let baseUrl;

switch(env){
    case 'dev':
        baseUrl = 'http://localhost:3000';
        break;
    case 'staging':
        baseUrl = 'http://staging.myshop.com';
        break;
    case 'prod':
        baseUrl = 'https://myshop.com';
        break;
    default:
        console.log('UnKnown env');
}

console.log(baseUrl);


/**
 * const retries = process.env.CI: 2: 0;
 * 
 * 
 * let retries: number;
 * if(process.env.CI){
 *      rettries = 2;
 * }else{
 *      retries = 0;
 * }
 * 
 */