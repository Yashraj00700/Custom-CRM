import { useState, useEffect } from 'react';
import { Bell } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRealtime } from '../context/RealtimeContext';
import { useAuth } from '../context/AuthContext';
import { cn } from '../lib/utils';
import api from '../lib/api';

interface Notification {
    id: string;
    title: string;
    message: string;
    read: boolean;
    type: string;
    createdAt: string;
}

export const NotificationsMenu = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const { socket } = useRealtime();
    const { user } = useAuth();

    const unreadCount = notifications.filter(n => !n.read).length;

    useEffect(() => {
        // Fetch initial notifications
        const fetchNotifications = async () => {
            try {
                const res = await api.get('/notifications');
                setNotifications(res.data);
            } catch (error) {
                console.error('Failed to fetch notifications', error);
            }
        };

        if (user) {
            fetchNotifications();
        }

        // Listen for realtime notifications
        if (socket) {
            socket.on('notification', (newNotification: Notification) => {
                setNotifications(prev => [newNotification, ...prev]);
                // Optional: Play sound or show toast
            });
        }

        return () => {
            if (socket) {
                socket.off('notification');
            }
        };
    }, [socket, user]);

    const markAsRead = async (id: string) => {
        try {
            await api.patch(`/notifications/${id}/read`);
            setNotifications(prev =>
                prev.map(n => (n.id === id ? { ...n, read: true } : n))
            );
        } catch (error) {
            console.error('Failed to mark as read', error);
        }
    };

    return (
        <div className="relative z-50">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="relative p-2 rounded-full hover:bg-white/10 transition-colors"
            >
                <Bell className="w-6 h-6 text-foreground" />
                {unreadCount > 0 && (
                    <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 rounded-full text-[10px] flex items-center justify-center text-white border border-background">
                        {unreadCount}
                    </span>
                )}
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className="absolute right-0 mt-2 w-80 bg-popover/95 backdrop-blur-md border border-border/50 rounded-xl shadow-2xl overflow-hidden"
                    >
                        <div className="p-4 border-b border-border/50 flex justify-between items-center">
                            <h3 className="font-semibold">Notifications</h3>
                            {unreadCount > 0 && (
                                <span className="text-xs text-muted-foreground">{unreadCount} unread</span>
                            )}
                        </div>
                        <div className="max-h-[400px] overflow-y-auto">
                            {notifications.length === 0 ? (
                                <div className="p-8 text-center text-muted-foreground text-sm">
                                    No notifications yet
                                </div>
                            ) : (
                                notifications.map((notification) => (
                                    <div
                                        key={notification.id}
                                        className={cn(
                                            "p-4 border-b border-border/50 hover:bg-accent/50 transition-colors cursor-pointer",
                                            !notification.read && "bg-primary/5"
                                        )}
                                        onClick={() => markAsRead(notification.id)}
                                    >
                                        <div className="flex justify-between items-start mb-1">
                                            <h4 className={cn("text-sm font-medium", !notification.read && "text-primary")}>
                                                {notification.title}
                                            </h4>
                                            <span className="text-[10px] text-muted-foreground">
                                                {new Date(notification.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                            </span>
                                        </div>
                                        <p className="text-xs text-muted-foreground line-clamp-2">
                                            {notification.message}
                                        </p>
                                    </div>
                                ))
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};
