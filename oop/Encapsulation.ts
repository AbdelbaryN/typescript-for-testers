class Wallet{
    private balance: number = 0;

    deposite(amount: number): void{  // ايداع
        if(amount <=0){
            console.log('Amount must be more than 0');
            return;
        }
        this.balance += amount; // this.balance = this.balance + amount
    }

    withdraw(amount: number): void{    // سحب
        if(amount > this.balance){
            console.log('Not Enough Balance');
            return;
        }
        this.balance -= amount; // this.balance = this.balance - amount
    }

    getBalance(): number{
        return this.balance;
    }


    /**
     * get currentBalance(): number{
     *  return this.balance;
     * }
     */
}

const wallet = new Wallet();
wallet.deposite(500);
wallet.deposite(-100);
wallet.withdraw(800);
wallet.withdraw(200);

console.log(wallet.getBalance());
// console.log(wallet.currentBalance);


// get and set

class TestUser{
    firstName: string;
    lastName: string;

    constructor(firstName: string, lastName: string ){
        this.firstName = firstName;
        this.lastName = lastName;
    }

    get fullName():string{
        return `${this.firstName} ${this.lastName}`;
    }

    set  fullName(value: string){
        const parts = value.split(' '); //Sara Ashraf
        this.firstName = parts[0] ?? '';
        this.lastName = parts [1] ?? '';
    }
}

const user = new TestUser('Sara', 'Ashraf');
console.log(user.fullName);

user.fullName = 'Abdelbary Nasser';
console.log(user.firstName);
console.log(user.lastName);