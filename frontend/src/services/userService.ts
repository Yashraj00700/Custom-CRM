import api from '../lib/api';

export interface User {
    id: string;
    name: string;
    email: string;
    role: 'ADMIN' | 'EMPLOYEE' | 'HR';
    points: number;
}

export const userService = {
    async getAll() {
        const { data } = await api.get<User[]>('/users');
        return data;
    }
};
