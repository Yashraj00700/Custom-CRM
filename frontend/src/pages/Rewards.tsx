import { useEffect, useState } from 'react';
import { rewardService, type Reward, type RewardLog } from '../services/rewardService';
import { Gift, Clock, CheckCircle, Plus } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { toast } from 'sonner';
import { motion } from 'framer-motion';

export default function Rewards() {
    const { user } = useAuth();
    const [rewards, setRewards] = useState<Reward[]>([]);
    const [history, setHistory] = useState<RewardLog[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchData = async () => {
        try {
            const [rewardsData, historyData] = await Promise.all([
                rewardService.getAll(),
                rewardService.getHistory()
            ]);
            setRewards(rewardsData);
            setHistory(historyData);
        } catch (error) {
            console.error('Failed to fetch rewards', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleRedeem = async (reward: Reward) => {
        // if (!confirm(`Redeem ${reward.title} for ${reward.points} points?`)) return;
        try {
            await rewardService.redeem(reward.id);
            fetchData(); // Refresh history
            toast.success(`Redeemed ${reward.title}!`);
        } catch (error) {
            console.error(error);
            toast.error('Failed to redeem reward');
        }
    };

    const handleApprove = async (logId: string) => {
        try {
            await rewardService.approve(logId);
            fetchData();
        } catch (error) {
            alert('Failed to approve');
        }
    };

    const handleSeed = async () => {
        await rewardService.seed();
        fetchData();
    };

    if (loading) return <div className="p-8 text-white">Loading rewards...</div>;

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-white">Employee Rewards</h1>
                    <p className="text-gray-400">Balance: <span className="text-blue-400 font-bold">{user?.points || 0} Points</span></p>
                </div>
                <button onClick={handleSeed} className="flex gap-2 bg-blue-600 text-white px-3 py-2 rounded-lg text-sm"><Plus size={16} /> Seed Rewards</button>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                {rewards.map((reward, index) => (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.05 }}
                        key={reward.id}
                        className="flex flex-col rounded-xl border border-gray-800 bg-gray-900 p-6"
                    >
                        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-500/10 text-blue-500">
                            <Gift className="h-6 w-6" />
                        </div>
                        <h3 className="text-lg font-semibold text-white">{reward.title}</h3>
                        <p className="mt-1 flex-1 text-sm text-gray-400">{reward.description}</p>
                        <div className="mt-4 flex items-center justify-between">
                            <span className="font-bold text-blue-400">{reward.points} pts</span>
                            <button
                                onClick={() => handleRedeem(reward)}
                                className="rounded-lg bg-white px-4 py-2 text-sm font-medium text-black hover:bg-gray-200"
                            >
                                Redeem
                            </button>
                        </div>
                    </motion.div>
                ))}
            </div>

            <div className="rounded-xl border border-gray-800 bg-gray-900 p-6">
                <h2 className="mb-4 text-lg font-semibold text-white">Redemption History</h2>
                <div className="space-y-4">
                    {history.length === 0 ? <p className="text-gray-500">No activity yet.</p> : history.map(log => (
                        <div key={log.id} className="flex items-center justify-between border-b border-gray-800 pb-4 last:border-0 last:pb-0">
                            <div className="flex items-center gap-3">
                                <div className={`p-2 rounded-full ${log.approvedById ? 'bg-green-500/10 text-green-500' : 'bg-yellow-500/10 text-yellow-500'}`}>
                                    {log.approvedById ? <CheckCircle size={16} /> : <Clock size={16} />}
                                </div>
                                <div>
                                    <h4 className="font-medium text-white">{log.reward.title}</h4>
                                    <p className="text-xs text-gray-400">{new Date(log.timestamp).toLocaleDateString()}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <span className={`text-xs font-medium ${log.approvedById ? 'text-green-500' : 'text-yellow-500'}`}>
                                    {log.approvedById ? 'APPROVED' : 'PENDING'}
                                </span>
                                {user?.role === 'ADMIN' && !log.approvedById && (
                                    <button onClick={() => handleApprove(log.id)} className="text-xs bg-green-600 text-white px-2 py-1 rounded">Approve</button>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
