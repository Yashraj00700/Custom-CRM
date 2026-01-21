import { useEffect, useState } from 'react';
import { userService, type User } from '../services/userService';
import { Loader2, Shield, User as UserIcon, Award } from 'lucide-react';

export default function Employees() {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const data = await userService.getAll();
                setUsers(data);
            } catch (error) {
                console.error('Failed to fetch users', error);
            } finally {
                setLoading(false);
            }
        };
        fetchUsers();
    }, []);

    if (loading) return <div className="flex h-64 items-center justify-center"><Loader2 className="animate-spin text-blue-500" /></div>;

    return (
        <div>
            <h1 className="mb-6 text-2xl font-bold text-white">Employee Directory</h1>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {users.map(user => (
                    <div key={user.id} className="flex flex-col rounded-xl border border-gray-800 bg-gray-900 p-6">
                        <div className="mb-4 flex items-center gap-4">
                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-800 text-gray-400">
                                <UserIcon className="h-6 w-6" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-white">{user.name || 'Unnamed User'}</h3>
                                <p className="text-sm text-gray-500">{user.email}</p>
                            </div>
                        </div>

                        <div className="mt-auto flex items-center justify-between border-t border-gray-800 pt-4">
                            <div className="flex items-center gap-2">
                                <Shield className="h-4 w-4 text-blue-500" />
                                <span className="text-sm font-medium text-gray-300">{user.role}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Award className="h-4 w-4 text-yellow-500" />
                                <span className="text-sm font-bold text-white">{user.points} pts</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
