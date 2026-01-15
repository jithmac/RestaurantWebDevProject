"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { supabase } from "@/lib/supabase";
import { cn } from "@/lib/utils";
import {
    BarChart3,
    Users,
    Calendar,
    Clock,
    ChevronDown,
    MoreHorizontal,
    Search,
    Filter,
    Loader2
} from "lucide-react";

const AdminDashboard = () => {
    const [reservations, setReservations] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState("All");
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const router = useRouter();

    useEffect(() => {
        const auth = localStorage.getItem("admin_auth");
        if (!auth) {
            router.push("/admin-login");
        } else {
            setIsAuthenticated(true);
            fetchReservations();
        }
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("admin_auth");
        router.push("/admin-login");
    };

    const fetchReservations = async () => {
        setLoading(true);
        try {
            const { data, error } = await supabase
                .from('reservations')
                .select('*')
                .order('created_at', { ascending: false });

            if (error) throw error;
            console.log("Admin Data Fetched:", data);
            setReservations(data || []);
        } catch (error) {
            console.error("Error fetching reservations:", error);
            // Fallback just in case
            setReservations([]);
        } finally {
            setLoading(false);
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'New': return 'text-blue-400 bg-blue-400/10';
            case 'Contacted': return 'text-gold bg-gold/10';
            case 'Reserved': return 'text-emerald-400 bg-emerald-400/10';
            case 'Cancelled': return 'text-rose-400 bg-rose-400/10';
            default: return 'text-white/40 bg-white/5';
        }
    };

    const filteredReservations = reservations.filter(res => {
        if (activeTab === "All") return true;
        return res.status === activeTab;
    });

    if (!isAuthenticated) return null;

    return (
        <div className="min-h-screen bg-matte-black pt-24 pb-12 px-6">
            <div className="max-w-7xl mx-auto">
                <header className="flex flex-col md:row justify-between items-start md:items-center gap-6 mb-12">
                    <div>
                        <span className="text-gold uppercase tracking-[0.3em] text-[10px] font-bold block mb-2">Management Suite</span>
                        <h1 className="text-4xl font-serif text-white">Admin <span className="italic">Portal</span></h1>
                    </div>

                    <div className="flex items-center gap-6">
                        <div className="flex items-center gap-4 bg-white/5 p-1 border border-white/10 glass rounded-lg">
                            {["All", "New", "Reserved"].map(tab => (
                                <button
                                    key={tab}
                                    onClick={() => setActiveTab(tab)}
                                    className={cn(
                                        "px-6 py-2 text-xs uppercase tracking-widest transition-all rounded-md",
                                        activeTab === tab ? "bg-gold text-black font-bold" : "text-white/40 hover:text-white"
                                    )}
                                >
                                    {tab}
                                </button>
                            ))}
                        </div>
                        <button
                            onClick={handleLogout}
                            className="text-[10px] uppercase tracking-widest text-white/30 hover:text-rose-400 transition-colors"
                        >
                            Logout
                        </button>
                    </div>
                </header>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
                    {[
                        { label: "Total Bookings", value: reservations.length, icon: BarChart3 },
                        { label: "New Requests", value: reservations.filter(r => r.status === 'New').length, icon: Clock },
                        { label: "Confirmed", value: reservations.filter(r => r.status === 'Reserved').length, icon: Calendar },
                        { label: "Expected Guests", value: reservations.reduce((acc, r) => acc + (Number(r.group_size) || 0), 0), icon: Users },
                    ].map((stat, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="glass p-6 border border-white/5"
                        >
                            <div className="flex justify-between items-start mb-4">
                                <stat.icon className="text-gold w-5 h-5" />
                                <span className="text-[10px] uppercase tracking-widest text-white/30">Live Data</span>
                            </div>
                            <div className="text-3xl font-serif text-white mb-1">{stat.value}</div>
                            <div className="text-[10px] uppercase tracking-widest text-white/40">{stat.label}</div>
                        </motion.div>
                    ))}
                </div>

                {/* Reservations Table */}
                <div className="glass border border-white/5 overflow-hidden">
                    <div className="p-6 border-b border-white/5 flex flex-col md:row justify-between items-center gap-4">
                        <div className="relative w-full md:w-96">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 w-4 h-4" />
                            <input
                                placeholder="Search reservations..."
                                className="w-full bg-white/5 border border-white/10 rounded-full py-2 pl-12 pr-4 text-sm text-white focus:border-gold outline-none transition-colors"
                            />
                        </div>
                        <button className="flex items-center gap-2 text-xs uppercase tracking-widest text-white/40 hover:text-white transition-colors">
                            <Filter size={14} /> Filter Results
                        </button>
                    </div>

                    <div className="overflow-x-auto min-h-[200px]">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-white/5 text-[10px] uppercase tracking-[0.2em] text-white/30">
                                    <th className="px-6 py-4 font-normal">Customer</th>
                                    <th className="px-6 py-4 font-normal">Date</th>
                                    <th className="px-6 py-4 font-normal">Party</th>
                                    <th className="px-6 py-4 font-normal">Occasion</th>
                                    <th className="px-6 py-4 font-normal">Status</th>
                                    <th className="px-6 py-4 font-normal text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {filteredReservations.map((res) => (
                                    <tr key={res.id} className="hover:bg-white/[0.02] transition-colors group">
                                        <td className="px-6 py-6">
                                            <div className="font-medium text-white">{res.name}</div>
                                            <div className="text-xs text-white/40 mt-1">{res.email}</div>
                                        </td>
                                        <td className="px-6 py-6 text-sm text-white/70">
                                            {res.date ? new Date(res.date).toLocaleDateString('en-GB') : 'N/A'}
                                        </td>
                                        <td className="px-6 py-6 text-sm text-white/70">
                                            {res.group_size} Guests
                                        </td>
                                        <td className="px-6 py-6">
                                            <span className="text-[10px] uppercase tracking-widest px-2 py-1 border border-white/10 text-white/50 rounded">
                                                {res.occasion || 'Dining'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-6">
                                            <span className={cn("text-[10px] uppercase tracking-widest font-bold px-3 py-1 rounded-full", getStatusColor(res.status))}>
                                                {res.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-6 text-right">
                                            <button className="text-white/20 hover:text-gold transition-colors">
                                                <MoreHorizontal size={18} />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>

                        {loading && (
                            <div className="p-20 text-center text-white/20">
                                <Loader2 className="animate-spin mx-auto mb-4" />
                                <p className="text-xs uppercase tracking-widest">Accessing Secure Records...</p>
                            </div>
                        )}

                        {!loading && filteredReservations.length === 0 && (
                            <div className="p-20 text-center text-white/20">
                                <p className="text-xs uppercase tracking-widest font-bold">No Records Found for {activeTab}</p>
                                <p className="text-[10px] mt-2 opacity-50">Try selecting "All" or submitting a new reservation.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
