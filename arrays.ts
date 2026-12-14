let arr: string[] = ['Ahmed', 'Ali', 'Mona', 'Sara']
let arr2: string[] = ['Ahmed', 'Ali', 'Mona', 'Sara']

let statusCode: number[] = [200,201,400,404]


//console.log(arr === arr2);

arr.push('Mai');

for(let name of arr){
    console.log(name);
}

console.log('**********************************************')
arr2.pop()

for(let name of arr2){
    console.log(name);
}

//console.log(arr[3])

const prices: number[] = [120, 450, 80, 999, 300]
prices.forEach((price) =>{
    console.log(`Price: ${price} EGP`);
});