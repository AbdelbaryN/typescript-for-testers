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