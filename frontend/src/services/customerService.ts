import api from '../lib/api';

export interface Customer {
    id: string;
    name: string;
    email: string;
    journeyStage: 'Awareness' | 'Consideration' | 'Decision' | 'Retention';
    status: string;
}

export const customerService = {
    async getAll() {
        const { data } = await api.get<Customer[]>('/customers');
        return data;
    },

    async create(customer: Partial<Customer>) {
        const { data } = await api.post<Customer>('/customers', customer);
        return data;
    },

    async updateStage(id: string, stage: string) {
        const { data } = await api.patch<Customer>(`/customers/${id}/stage`, { stage });
        return data;
    },

    async seed() {
        await api.post('/customers/seed');
    }
};
