import api from '../lib/api';

export interface Task {
    id: string;
    title: string;
    description: string;
    status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'OVERDUE';
    assignedTo?: {
        id: string;
        name: string;
        email: string;
    };
    dueDate?: string;
}

export const taskService = {
    async getAll() {
        const { data } = await api.get<Task[]>('/tasks');
        return data;
    },

    async create(task: Partial<Task> & { assignedToId: string }) {
        const { data } = await api.post<Task>('/tasks', task);
        return data;
    },

    async updateStatus(id: string, status: string) {
        const { data } = await api.patch<Task>(`/tasks/${id}/status`, { status });
        return data;
    },
};
