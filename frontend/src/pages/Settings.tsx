import { GlassCard } from '../components/ui/GlassCard';
import { motion } from 'framer-motion';
import { Bell, Moon, Shield, User } from 'lucide-react';
import { useState } from 'react';

export default function Settings() {
    const [notifications, setNotifications] = useState(true);
    const [darkMode, setDarkMode] = useState(true);

    const toggle = (state: boolean, setState: (v: boolean) => void) => (
        <div
            className={`w-12 h-6 flex items-center rounded-full p-1 cursor-pointer transition-colors ${state ? 'bg-primary' : 'bg-muted'}`}
            onClick={() => setState(!state)}
        >
            <motion.div
                layout
                className="bg-white w-4 h-4 rounded-full shadow-md"
            />
        </div>
    );

    return (
        <div className="space-y-6 max-w-4xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <GlassCard delay={0.1} className="space-y-4">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-primary/10 rounded-lg text-primary">
                            <User className="h-5 w-5" />
                        </div>
                        <h3 className="text-lg font-semibold">Profile Settings</h3>
                    </div>
                    <div className="space-y-4">
                        <div className="grid gap-2">
                            <label className="text-sm font-medium">Display Name</label>
                            <input type="text" defaultValue="Admin User" className="p-2 rounded-lg bg-background/50 border border-border focus:ring-2 ring-primary outline-none" />
                        </div>
                        <div className="grid gap-2">
                            <label className="text-sm font-medium">Email Address</label>
                            <input type="email" defaultValue="admin@test.com" className="p-2 rounded-lg bg-background/50 border border-border focus:ring-2 ring-primary outline-none" />
                        </div>
                        <button className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors w-full">
                            Save Changes
                        </button>
                    </div>
                </GlassCard>

                <GlassCard delay={0.2} className="space-y-6">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-secondary/10 rounded-lg text-secondary">
                            <Bell className="h-5 w-5" />
                        </div>
                        <h3 className="text-lg font-semibold">Preferences</h3>
                    </div>

                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <Bell className="h-5 w-5 text-muted-foreground" />
                            <div>
                                <p className="font-medium">Push Notifications</p>
                                <p className="text-xs text-muted-foreground">Receive alerts for new tasks</p>
                            </div>
                        </div>
                        {toggle(notifications, setNotifications)}
                    </div>

                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <Moon className="h-5 w-5 text-muted-foreground" />
                            <div>
                                <p className="font-medium">Dark Mode</p>
                                <p className="text-xs text-muted-foreground">Toggle application theme</p>
                            </div>
                        </div>
                        {toggle(darkMode, setDarkMode)}
                    </div>

                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <Shield className="h-5 w-5 text-muted-foreground" />
                            <div>
                                <p className="font-medium">2FA Authentication</p>
                                <p className="text-xs text-muted-foreground">Enhanced security layer</p>
                            </div>
                        </div>
                        <div className="w-12 h-6 flex items-center rounded-full p-1 bg-muted cursor-not-allowed">
                            <div className="bg-white/50 w-4 h-4 rounded-full shadow-md" />
                        </div>
                    </div>
                </GlassCard>
            </div>
        </div>
    );
}
