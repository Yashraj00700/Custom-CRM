import { useEffect, useState } from 'react';
import { taskService, type Task } from '../services/taskService';
import { Plus, Loader2, CheckCircle2, Circle, Clock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'framer-motion';

const STATUSES = ['PENDING', 'IN_PROGRESS', 'COMPLETED'];

export default function TaskBoard() {
    const { user } = useAuth();
    const [tasks, setTasks] = useState<Task[]>([]);
    const [loading, setLoading] = useState(true);

    // Simple modal state for creating task
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newTaskTitle, setNewTaskTitle] = useState('');
    const [newTaskDesc, setNewTaskDesc] = useState('');

    const fetchTasks = async () => {
        try {
            const data = await taskService.getAll();
            setTasks(data);
        } catch (error) {
            console.error('Failed to fetch tasks', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    const handleStatusChange = async (taskId: string, newStatus: string) => {
        // Optimistic update
        setTasks(prev => prev.map(t => t.id === taskId ? { ...t, status: newStatus as any } : t));
        try {
            await taskService.updateStatus(taskId, newStatus);
        } catch (error) {
            console.error('Failed to update status', error);
            fetchTasks();
        }
    };

    const handleCreateTask = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!user) return;
        try {
            // Auto-assign to self if employee, or logic for admin to assign to others (skipped for brevity)
            await taskService.create({
                title: newTaskTitle,
                description: newTaskDesc,
                assignedToId: user.id, // For now, assign to self to simplify demo
                status: 'PENDING'
            });
            setIsModalOpen(false);
            setNewTaskTitle('');
            setNewTaskDesc('');
            fetchTasks();
            toast.success('Task created!');
        } catch (error) {
            console.error('Failed to create task', error);
            toast.error('Failed to create task');
        }
    };

    if (loading) return <div className="flex h-64 items-center justify-center"><Loader2 className="animate-spin text-blue-500" /></div>;

    return (
        <div className="h-full">
            <div className="mb-6 flex items-center justify-between">
                <h1 className="text-2xl font-bold text-white">Task Board</h1>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                >
                    <Plus className="h-4 w-4" />
                    New Task
                </button>
            </div>

            <div className="grid h-[calc(100vh-12rem)] grid-cols-3 gap-6 overflow-hidden">
                {STATUSES.map((status, index) => (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        key={status}
                        className="flex flex-col rounded-xl border border-gray-800 bg-gray-900/50"
                    >
                        <div className="border-b border-gray-800 p-4 font-semibold text-gray-300 flex items-center gap-2">
                            {status === 'PENDING' && <Circle className="text-gray-500 h-4 w-4" />}
                            {status === 'IN_PROGRESS' && <Clock className="text-blue-500 h-4 w-4" />}
                            {status === 'COMPLETED' && <CheckCircle2 className="text-green-500 h-4 w-4" />}
                            {status.replace('_', ' ')}
                            <span className="ml-auto rounded-full bg-gray-800 px-2 py-0.5 text-xs text-gray-400">
                                {tasks.filter(t => t.status === status).length}
                            </span>
                        </div>

                        <div className="flex-1 overflow-y-auto p-4 space-y-3">
                            <AnimatePresence>
                                {tasks
                                    .filter(t => t.status === status)
                                    .map(task => (
                                        <motion.div
                                            layout
                                            initial={{ opacity: 0, scale: 0.95 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0, scale: 0.9 }}
                                            key={task.id}
                                            className="rounded-lg border border-gray-800 bg-gray-950 p-4 shadow-sm hover:border-gray-700"
                                        >
                                            <h3 className="font-medium text-white">{task.title}</h3>
                                            <p className="text-xs text-gray-500 mt-1">{task.description}</p>
                                            <div className='flex items-center justify-between mt-3'>
                                                <span className="text-xs text-gray-600 bg-gray-900 px-2 py-1 rounded">
                                                    {task.assignedTo?.name || 'Unassigned'}
                                                </span>
                                                {status !== 'COMPLETED' && (
                                                    <button
                                                        onClick={() => handleStatusChange(task.id, status === 'PENDING' ? 'IN_PROGRESS' : 'COMPLETED')}
                                                        className="text-xs text-blue-400 hover:text-blue-300"
                                                    >
                                                        Next &rarr;
                                                    </button>
                                                )}
                                            </div>
                                        </motion.div>
                                    ))}
                            </AnimatePresence>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Simple Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
                    <div className="w-full max-w-md rounded-xl border border-gray-800 bg-gray-900 p-6 shadow-2xl">
                        <h2 className="mb-4 text-xl font-bold text-white">Create New Task</h2>
                        <form onSubmit={handleCreateTask} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-400">Title</label>
                                <input
                                    type="text"
                                    required
                                    value={newTaskTitle}
                                    onChange={e => setNewTaskTitle(e.target.value)}
                                    className="mt-1 block w-full rounded-lg border border-gray-700 bg-gray-950 px-3 py-2 text-white placeholder-gray-500 focus:border-blue-500 focus:outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-400">Description</label>
                                <textarea
                                    value={newTaskDesc}
                                    onChange={e => setNewTaskDesc(e.target.value)}
                                    className="mt-1 block w-full rounded-lg border border-gray-700 bg-gray-950 px-3 py-2 text-white placeholder-gray-500 focus:border-blue-500 focus:outline-none"
                                />
                            </div>
                            <div className="flex justify-end gap-3 pt-4">
                                <button
                                    type="button"
                                    onClick={() => setIsModalOpen(false)}
                                    className="rounded-lg px-4 py-2 text-sm font-medium text-gray-400 hover:text-white"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                                >
                                    Create Task
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
