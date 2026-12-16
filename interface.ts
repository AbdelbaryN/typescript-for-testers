interface User {
    id: number;
    email: string;
    password: string;
    role: 'admin' | 'customer';
    phone?: number;
    readonly createdAt: string;
}

const admin: User = {
    id: 1,
    email: 'admin@test.com',
    password: 'Admin@test.com',
    role: 'admin',
    createdAt: '2026-01-01'
}