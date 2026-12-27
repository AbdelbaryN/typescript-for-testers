export class ApiClient{
    readonly baseUrl: string;
    private token: string;
    public requestCount: number = 0;

    constructor(baseUrl: string, token: string){
        this.baseUrl = baseUrl;
        this.token = token;
    }

    get(path: string): void{
        this.requestCount++;
        console.log(`Get ${this.baseUrl}${path}`);
        console.log(`Authorization: Bearer ${this.maskToken()}`);
    }

    private maskToken(): string{
        return this.token.slice(0,3) + '*****';
    }
}

const client= new ApiClient('http://api.shop.com', 'abc123secret');
client.get('/users');
console.log(client.requestCount);


/*
client.maskToken();


console.log(client.token);
client.baseUrl = 'hello';*/


// Protected


class ApiClient1{
    protected token: string;
    private requestCount: number = 0;

    constructor(token:string){
        this.token = token;
    }

    protected buildHeder(): string{
        this.requestCount++;
        return `Authorization: Bearer ${this.token}`;
    }
}

class UserApi extends ApiClient1{
    getUsers():void{
        console.log('Get /users');
        console.log(this.buildHeder());
        console.log(this.token);
        //console.log(this.requestCount) 
    }
}

const api = new UserApi('abc123');
api.getUsers();
//console.log(api.token)