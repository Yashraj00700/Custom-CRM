import { useEffect, useState } from 'react';
import api from '../lib/api';
import { Loader2 } from 'lucide-react';
import { XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';

export default function Analytics() {
    const [loading, setLoading] = useState(true);
    const [data, setData] = useState<any>(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                // Fetch dashboard stats (reuse existing endpoint)
                const { data } = await api.get('/analytics/dashboard');
                setData(data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    if (loading) return <div className="flex h-64 items-center justify-center"><Loader2 className="animate-spin text-blue-500" /></div>;

    // Mock data for charts (since backend aggregates are simple)
    const revenueData = [
        { name: 'Jan', value: 4000 },
        { name: 'Feb', value: 3000 },
        { name: 'Mar', value: 5000 },
        { name: 'Apr', value: 4500 },
        { name: 'May', value: 6000 },
        { name: 'Jun', value: 7500 },
    ];

    const taskData = [
        { name: 'Pending', value: 12, color: '#9CA3AF' },
        { name: 'In Progress', value: 8, color: '#3B82F6' },
        { name: 'Completed', value: 24, color: '#10B981' },
        { name: 'Overdue', value: 3, color: '#EF4444' },
    ];

    return (
        <div className="space-y-8">
            <h1 className="text-2xl font-bold text-white">Analytics & Reports</h1>

            {/* Overview Cards (Reuse from Dashboard conceptually but different layout) */}
            <div className="grid gap-6 md:grid-cols-4">
                {data?.stats.map((stat: any, i: number) => (
                    <div key={i} className="bg-gray-900 border border-gray-800 p-4 rounded-xl">
                        <p className="text-gray-400 text-xs">{stat.label}</p>
                        <p className="text-2xl font-bold text-white mt-1">{stat.value}</p>
                    </div>
                ))}
            </div>

            <div className="grid gap-6 md:grid-cols-2">
                {/* Rev Chart */}
                <div className="bg-gray-900 border border-gray-800 p-6 rounded-xl h-80">
                    <h3 className="text-white font-semibold mb-4">Revenue Trend</h3>
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={revenueData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                            <XAxis dataKey="name" stroke="#9CA3AF" />
                            <YAxis stroke="#9CA3AF" />
                            <Tooltip contentStyle={{ backgroundColor: '#1F2937', border: 'none', color: '#fff' }} />
                            <Line type="monotone" dataKey="value" stroke="#3B82F6" strokeWidth={2} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>

                {/* Task Distribution */}
                <div className="bg-gray-900 border border-gray-800 p-6 rounded-xl h-80">
                    <h3 className="text-white font-semibold mb-4">Task Status Distribution</h3>
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={taskData}
                                cx="50%"
                                cy="50%"
                                innerRadius={60}
                                outerRadius={80}
                                paddingAngle={5}
                                dataKey="value"
                            >
                                {taskData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                ))}
                            </Pie>
                            <Tooltip contentStyle={{ backgroundColor: '#1F2937', border: 'none', color: '#fff' }} />
                            <Legend />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
}
