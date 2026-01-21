import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { customerService, type Customer } from '../services/customerService';
import { ArrowRight, Plus, Loader2 } from 'lucide-react';

const STAGES = ['Awareness', 'Consideration', 'Decision', 'Retention'];

export default function JourneyMap() {
    const [customers, setCustomers] = useState<Customer[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchCustomers = async () => {
        try {
            const data = await customerService.getAll();
            setCustomers(data);
        } catch (error) {
            console.error('Failed to fetch customers', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCustomers();
    }, []);

    const handleSeed = async () => {
        setLoading(true);
        await customerService.seed();
        await fetchCustomers();
    };

    const moveStage = async (customer: Customer, nextStage: string) => {
        // Optimistic update
        setCustomers(prev => prev.map(c => c.id === customer.id ? { ...c, journeyStage: nextStage as any } : c));
        try {
            await customerService.updateStage(customer.id, nextStage);
        } catch (error) {
            console.error('Failed to update stage', error);
            fetchCustomers(); // Revert on error
        }
    };

    if (loading) return <div className="flex h-64 items-center justify-center"><Loader2 className="animate-spin text-blue-500" /></div>;

    return (
        <div className="h-full">
            <div className="mb-6 flex items-center justify-between">
                <h1 className="text-2xl font-bold text-white">Customer Journey Map</h1>
                <button
                    onClick={handleSeed}
                    className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                >
                    <Plus className="h-4 w-4" />
                    Seed Demo Data
                </button>
            </div>

            <div className="grid h-[calc(100vh-12rem)] grid-cols-4 gap-4 overflow-hidden">
                {STAGES.map((stage, index) => (
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        key={stage}
                        className="flex flex-col rounded-xl border border-gray-800 bg-gray-900/50"
                    >
                        <div className={`border-b border-gray-800 p-4 font-semibold text-gray-300 ${index === 0 ? 'border-t-4 border-t-blue-500' :
                            index === 1 ? 'border-t-4 border-t-yellow-500' :
                                index === 2 ? 'border-t-4 border-t-purple-500' :
                                    'border-t-4 border-t-green-500'
                            }`}>
                            {stage}
                            <span className="ml-2 rounded-full bg-gray-800 px-2 py-0.5 text-xs text-gray-400">
                                {customers.filter(c => c.journeyStage === stage).length}
                            </span>
                        </div>

                        <div className="flex-1 overflow-y-auto p-4 space-y-3">
                            <AnimatePresence>
                                {customers
                                    .filter(c => c.journeyStage === stage)
                                    .map(customer => (
                                        <motion.div
                                            layout
                                            initial={{ opacity: 0, scale: 0.9 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0, scale: 0.9 }}
                                            key={customer.id}
                                            className="rounded-lg border border-gray-800 bg-gray-950 p-4 shadow-sm transition-all hover:border-gray-700"
                                        >
                                            <h3 className="font-medium text-white">{customer.name}</h3>
                                            <p className="text-xs text-gray-500">{customer.email}</p>

                                            {index < STAGES.length - 1 && (
                                                <button
                                                    onClick={() => moveStage(customer, STAGES[index + 1])}
                                                    className="mt-3 flex w-full items-center justify-center gap-1 rounded bg-gray-900 py-1.5 text-xs font-medium text-gray-400 hover:bg-gray-800 hover:text-white"
                                                >
                                                    Advance <ArrowRight className="h-3 w-3" />
                                                </button>
                                            )}
                                        </motion.div>
                                    ))}
                            </AnimatePresence>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
