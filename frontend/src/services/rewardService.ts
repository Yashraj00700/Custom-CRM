import api from '../lib/api';

export interface Reward {
    id: string;
    title: string;
    description: string;
    points: number;
}

export interface RewardLog {
    id: string;
    reward: Reward;
    timestamp: string;
    approvedById?: string;
}

export const rewardService = {
    async getAll() {
        const { data } = await api.get<Reward[]>('/rewards');
        return data;
    },

    async redeem(id: string) {
        const { data } = await api.post(`/rewards/${id}/redeem`);
        return data;
    },

    async getHistory() {
        const { data } = await api.get<RewardLog[]>('/rewards/history');
        return data;
    },

    async approve(logId: string) {
        const { data } = await api.post(`/rewards/${logId}/approve`);
        return data;
    },

    async seed() {
        await api.post('/rewards/seed');
    }
};
