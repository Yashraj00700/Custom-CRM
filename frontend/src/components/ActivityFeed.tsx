import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GlassCard } from './ui/GlassCard';
import { Activity } from 'lucide-react';
import api from '../lib/api';

interface ActivityLog {
    id: string;
    action: string;
    details: string;
    userId: string;
    createdAt: string;
    user: {
        name: string;
        email: string;
    }
}

export const ActivityFeed = () => {
    const [activities, setActivities] = useState<ActivityLog[]>([]);

    useEffect(() => {
        const fetchActivity = async () => {
            try {
                const res = await api.get('/activity');
                setActivities(res.data);
            } catch (e) {
                console.error(e);
            }
        }
        fetchActivity();
    }, []);

    return (
        <GlassCard className="h-full">
            <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-orange-500/10 rounded-lg text-orange-500">
                    <Activity className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-semibold">Recent Activity</h3>
            </div>

            <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2">
                <AnimatePresence>
                    {activities.length === 0 && <p className="text-muted-foreground text-sm">No recent activity.</p>}
                    {activities.map((item, index) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.05 }}
                            className="flex gap-4 p-3 rounded-xl hover:bg-white/5 transition-colors border-l-2 border-transparent hover:border-primary"
                        >
                            <div className="h-2 w-2 mt-2 rounded-full bg-primary shrink-0" />
                            <div>
                                <p className="text-sm font-medium">
                                    <span className="text-primary">{item.user?.name}</span> {item.action}
                                </p>
                                <p className="text-xs text-muted-foreground mt-1">
                                    {item.details}
                                </p>
                                <p className="text-[10px] text-muted-foreground/50 mt-1">
                                    {new Date(item.createdAt).toLocaleString()}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
        </GlassCard>
    );
};
