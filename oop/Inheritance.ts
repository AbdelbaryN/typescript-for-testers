/*

class Customer{
    constructor(public email: string, public password: string){}


    login():void{
        console.log(`Login as ${this.email}`);
    }

    addToCart(product:string):void{
        console.log(`${this.email} added ${product} to cart`);
    }

}

class Admin{
    constructor(public email: string, public password: string){}
    login():void{
        console.log(`Login as ${this.email}`);
    }

    deleteUser(target: string):void{
        console.log(`${this.email} deleted ${target}`);
    }
}
    */


class User{
    email: string;
    password: string;

    constructor(email:string, password: string){
        this.email = email;
        this.password = password;
    }

    login():void{
        console.log(`Login as ${this.email}`);
    }

    logut():void{
        console.log(`${this.email} logged out`);
    }
}

class Customer extends User{

    addToCart(product:string):void{
        console.log(`${this.email} added ${product} to cart`);
    }

}


class Admin extends User{

    permissions: string[];
    constructor(email:string, password:string, permissions: string[]){
        super(email,password);
        this.permissions = permissions;
    }

    can(action:string):boolean{
        return this.permissions.includes(action);
    }

    deleteUser(target: string):void{
        console.log(`${this.email} deleted ${target}`);
    }
}

const customer = new Customer('Ahmed@test.com', 'Ahmed@123');
customer.login();
customer.addToCart('Mouse');


const admin = new Admin('admin@test.com', 'Admin@123', ['delete-users', 'view-reports']);
console.log(admin.email);
console.log(admin.can('delete-users'));
console.log(admin.can('edit-prices'));




/*admin.login();
admin.deleteUser('Spam@test.com');
admin.logut();*/