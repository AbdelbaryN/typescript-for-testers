console.log('1. Open Login Page');
setTimeout(() => console.log('2. Page loaded'), 4000);
console.log('3. Click on login Button');

/**
 * 
 * Promise :{1. pending, 2. fulfilled, 3. rejected}
 */

function delay(ms: number): Promise<void>{
    return new Promise((resolve) => setTimeout(resolve, ms));
}


async function runLoginTest(): Promise<void> {
    console.log('1. Open Login Page');
    await delay(3000);
    console.log('2. Page loaded');
    console.log('3. Click on login Button')
}

runLoginTest();