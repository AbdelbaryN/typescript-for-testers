class ApiClient{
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