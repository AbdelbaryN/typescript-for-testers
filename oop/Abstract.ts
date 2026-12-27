abstract class BasePage{
    constructor(public url: string){}

    open():void{
        console.log(`Navigate to ${this.url}`);
        console.log(`Expect title to be: ${this.getExpectedTitle()}`);
    }

    abstract getExpectedTitle():string;
}

class LoginPage extends BasePage{
    constructor(){
        super('/login');
    }
    getExpectedTitle(): string {
        return 'Login | MyShop';
    }
}

class CartPage extends BasePage{
    constructor(){
        super('/cart');
    }

    getExpectedTitle(): string {
        return 'Your Cart';
    }
}

const login = new LoginPage();
login.open();
const cart = new CartPage();
cart.open();