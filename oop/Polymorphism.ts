class User{
    constructor(public email: string){}

    describe(): string{
        return `User: ${this.email}`;
    }

    getHomePage():  string{
        return '/home';
    }
}

class Admin extends User{
    override getHomePage():string{
        return '/admin/dashboard';
    }

    override describe(): string {
        return `${super.describe()} [ADMIN]`;
    }
}

const user = new User('abdo@test.com');
const admin = new Admin('admin@test.com');

console.log(user.getHomePage()); // /home
console.log(admin.getHomePage()); // /admin/dashboard
console.log(admin.describe()); // User: admin@test.com [ADMIN]

class Notifier{
    send(message: string): void{
        console.log(`Noification: ${message}`);
    }
}

class EmailNotifier extends Notifier{
    override send(message: string): void {
        console.log(`Email: ${message}`);
    }
}

class SmsNotifier extends Notifier{
    override send(message: string): void {
        console.log(`Sms: ${message}`);
    }
}

class WhatsAppNotifier extends Notifier{
    override send(message: string): void {
        console.log(`WhatsApp: ${message}`);
    }
}

const email = new EmailNotifier();
const sms = new SmsNotifier();
const whats = new WhatsAppNotifier();

email.send('Hello Ahmed');
sms.send('order confirmed');
whats.send('hello whatsApp');