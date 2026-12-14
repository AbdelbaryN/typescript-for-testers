// 1- for

for(let i = 1; i<= 5; i++){
    console.log(`Running test case TC-${i} with const`);
}

/**
 * i= 1 true Running test case TC-1
 * i= 2 true Running test case TC-2
 * i= 3 true Running test case TC-3
 * i= 4 true Running test case TC-4
 * i= 5 true Running test case TC-5
 * i= 6 false
 */



// 2- for of
const browsers = ['chromium', 'firefox', 'webkit', 'edge'];

for(const browser of browsers){
    console.log(`Runnung login test on ${browser}`);
}

// 3- while

let attempts = 0;
const maxAttempts = 3;
let isPageLoadded = false;

while(!isPageLoadded && attempts < maxAttempts){
    attempts++;
    console.log(`Attemp ${attempts}....`);
    isPageLoadded = (attempts === 2);
}

/**
 * let page = 0;
 * do{
 *  page++
 * console.log('ssss)
 * }while(page < 3)
 */

const testResults = ['passed', 'passed', 'skipped', 'failed', 'passed']
for(const result of testResults){
    if(result === 'skipped'){
        continue;
    }
    if(result === 'failed'){
        console.log('Stopping: found a failure');
        break;
    }
    console.log(result);
}