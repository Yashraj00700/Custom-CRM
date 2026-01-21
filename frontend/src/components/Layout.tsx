import { Outlet, NavLink, useLocation } from "react-router-dom";
import { LayoutDashboard, Target, Users, Settings, Award, LogOut, ListTodo, ChartColumn, User } from "lucide-react";
import { cn } from "../lib/utils";
import { Toaster } from 'sonner';
import { useAuth } from "../context/AuthContext";
import { NotificationsMenu } from "./NotificationsMenu";
import { motion } from "framer-motion";

export default function Layout() {
    const { logout, user } = useAuth();
    const location = useLocation();

    const navItems = [
        { icon: LayoutDashboard, label: "Overview", to: "/" },
        { icon: ChartColumn, label: "Analytics", to: "/analytics" },
        { icon: Target, label: "Journey Map", to: "/journey" },
        { icon: Award, label: "Rewards", to: "/rewards" },
        { icon: ListTodo, label: "Tasks", to: "/tasks" },
        { icon: Users, label: "Employees", to: "/employees" },
        { icon: Settings, label: "Settings", to: "/settings" },
    ];

    const pageTitle = navItems.find(item => item.to === location.pathname)?.label || "Dashboard";

    return (
        <div className="flex h-screen bg-background text-foreground overflow-hidden relative">
            {/* Ambient Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-secondary/20 -z-10" />
            <div className="absolute top-0 left-0 w-96 h-96 bg-primary/30 rounded-full blur-3xl opacity-20 -z-10 animate-pulse" />
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/30 rounded-full blur-3xl opacity-20 -z-10 animate-pulse" />

            {/* Sidebar */}
            <aside className="w-64 glass border-r border-border/50 p-4 flex flex-col z-20 backdrop-blur-xl bg-background/40">
                <div className="mb-8 flex items-center gap-3 px-2">
                    <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center shadow-lg shadow-primary/25">
                        <span className="text-xl font-bold text-white">C</span>
                    </div>
                    <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
                        CRM SyS
                    </span>
                </div>

                <nav className="flex-1 space-y-2">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.to}
                            to={item.to}
                            className={({ isActive }) =>
                                cn(
                                    "flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-300 relative overflow-hidden group",
                                    isActive
                                        ? "text-white shadow-md shadow-primary/20"
                                        : "text-muted-foreground hover:text-foreground hover:bg-white/5"
                                )
                            }
                        >
                            {({ isActive }) => (
                                <>
                                    {isActive && (
                                        <motion.div
                                            layoutId="activeNav"
                                            className="absolute inset-0 bg-primary/90"
                                            initial={false}
                                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                        />
                                    )}
                                    <item.icon className="h-5 w-5 relative z-10" />
                                    <span className="relative z-10">{item.label}</span>
                                </>
                            )}
                        </NavLink>
                    ))}
                </nav>

                <div className="border-t border-border/50 pt-4 mt-4">
                    <button
                        onClick={logout}
                        className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-muted-foreground transition-all hover:bg-destructive/10 hover:text-destructive"
                    >
                        <LogOut className="h-5 w-5" />
                        Sign Out
                    </button>
                    <div className="mt-4 flex items-center gap-3 px-2 py-2 rounded-xl bg-white/5 border border-white/5">
                        <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-secondary to-pink-500 flex items-center justify-center text-xs font-bold text-white">
                            {user?.name?.charAt(0) || "U"}
                        </div>
                        <div className="flex-1 overflow-hidden">
                            <p className="text-sm font-medium truncate">{user?.name || "User"}</p>
                            <p className="text-xs text-muted-foreground truncate">{user?.role || "Employee"}</p>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-auto p-8 relative z-10">
                <header className="mb-8 flex items-center justify-between">
                    <div>
                        <motion.h1
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="text-3xl font-bold tracking-tight"
                        >
                            {pageTitle}
                        </motion.h1>
                        <p className="text-muted-foreground mt-1">
                            Welcome back, <span className="text-primary font-medium">{user?.name}</span>
                        </p>
                    </div>
                    <div className="flex items-center gap-4">
                        <NotificationsMenu />
                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            className="h-10 w-10 rounded-full bg-secondary/20 border border-secondary/50 flex items-center justify-center text-secondary cursor-pointer"
                        >
                            <User className="h-5 w-5" />
                        </motion.div>
                    </div>
                </header>

                <motion.div
                    key={location.pathname}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                >
                    <Outlet />
                </motion.div>
            </main>
            <Toaster position="top-right" theme="dark" richColors />
        </div>
    );
}
