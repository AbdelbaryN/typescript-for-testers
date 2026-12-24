/*

class TestUser {
    email: string = '';
    password: string = '';
    role: string = 'viewer';
}

const admin = new TestUser();
admin.email = 'admin@test.com';
admin.password = 'Admin@123';
admin.role = 'Admin';

const viewer = new TestUser();
viewer.email = 'viewer@test.com';
viewer.password = 'viewer@123';

console.log(admin.email);
console.log(viewer.email);
console.log(viewer.role);

const user = new TestUser();
console.log(user.email);
console.log(user.password);
console.log(user.role);

*/
class TestUser {
    email: string;
    password: string;
    role: string;

    constructor(email: string, password: string, role: string = 'viewer'){
        this.email = email;
        this.password = password;
        this.role = role;
    }

    describe(): string{
        return `${this.email} (${this.role})`;
    }

    isAdmin(): boolean {
        return this.role === 'admin';
    }

    login(): void{
        console.log('Go To /login');
        console.log(`Fill email: ${this.email}`);
        console.log(`Fill password: ********`);
        console.log('Click Login Button');
    }
}



const admin = new TestUser('admin@test.com','Admin@123', 'Admin');
const editor = new TestUser('editor@test.com', 'Editor@123', 'Editor');



console.log(admin.describe());
console.log(editor.isAdmin());
admin.login();


console.log(admin.email);
console.log(admin.password)
console.log(editor.role);

const guest = new TestUser('guest@test.com', 'Guest@123')
console.log(guest.role)