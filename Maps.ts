const envUrls = new Map<string, string>();
envUrls.set('dev', 'http://localhost:3000');
envUrls.set('staging', 'https://staging.myshop.com');
envUrls.set('prod', 'https://myshop.com');

console.log(envUrls.get('staging')); // https://staging.myshop.com
console.log(envUrls.get('qa')); // undefined
console.log(envUrls.has('prod')); // true
console.log(envUrls.size); // 3

envUrls.delete('dev');
console.log(envUrls.size); //2
envUrls.clear()
console.log(envUrls.size); 


const statusMessages = new Map<number, string>([
    [200, 'OK'],
    [401, 'Unauthorized'],
    [404, 'Not Found'],
]);

for(const [code, message] of statusMessages){
    console.log(`${code} -> ${message}`);
}