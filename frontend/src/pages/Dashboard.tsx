import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { useQuery } from '@tanstack/react-query';
import api from '../lib/api';
import { GlassCard } from '../components/ui/GlassCard';
import { ActivityFeed } from '../components/ActivityFeed';
import { Users, DollarSign, ListTodo, TrendingUp } from 'lucide-react';

export default function Dashboard() {
    const { data: stats } = useQuery({
        queryKey: ['dashboard-stats'],
        queryFn: async () => {
            const res = await api.get('/analytics/dashboard');
            return res.data;
        },
    });

    return (
        <div className="space-y-6">
            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <GlassCard delay={0.1}>
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-muted-foreground">Total Revenue</p>
                            <h3 className="text-2xl font-bold mt-1">${stats?.totalRevenue.toLocaleString() || '0'}</h3>
                        </div>
                        <div className="p-3 bg-primary/10 rounded-full text-primary">
                            <DollarSign className="w-6 h-6" />
                        </div>
                    </div>
                    <div className="mt-4 flex items-center text-sm text-green-500">
                        <TrendingUp className="w-4 h-4 mr-1" />
                        <span>+12.5% from last month</span>
                    </div>
                </GlassCard>

                <GlassCard delay={0.2}>
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-muted-foreground">Active Users</p>
                            <h3 className="text-2xl font-bold mt-1">{stats?.activeUsers || 0}</h3>
                        </div>
                        <div className="p-3 bg-secondary/10 rounded-full text-secondary">
                            <Users className="w-6 h-6" />
                        </div>
                    </div>
                </GlassCard>

                <GlassCard delay={0.3}>
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-muted-foreground">Pending Tasks</p>
                            <h3 className="text-2xl font-bold mt-1">{stats?.pendingTasks || 0}</h3>
                        </div>
                        <div className="p-3 bg-orange-500/10 rounded-full text-orange-500">
                            <ListTodo className="w-6 h-6" />
                        </div>
                    </div>
                </GlassCard>

                <GlassCard delay={0.4}>
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-muted-foreground">Conversion</p>
                            <h3 className="text-2xl font-bold mt-1">24.5%</h3>
                        </div>
                        <div className="p-3 bg-blue-500/10 rounded-full text-blue-500">
                            <TrendingUp className="w-6 h-6" />
                        </div>
                    </div>
                </GlassCard>
            </div>

            {/* Charts & Activity Feed */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <GlassCard className="lg:col-span-2 min-h-[400px]" delay={0.5}>
                    <h3 className="text-lg font-semibold mb-6">Revenue Overview</h3>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={stats?.revenueData || []}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                                <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: 'none', borderRadius: '8px' }}
                                    itemStyle={{ color: '#fff' }}
                                />
                                <Line type="monotone" dataKey="value" stroke="hsl(var(--primary))" strokeWidth={2} dot={false} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </GlassCard>

                <div className="lg:col-span-1">
                    <ActivityFeed />
                </div>
            </div>
        </div>
    );
}
