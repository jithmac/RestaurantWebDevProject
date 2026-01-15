"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Lock, Loader2, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const AdminLoginPage = () => {
    const [password, setPassword] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");
    const router = useRouter();

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError("");

        // Simple demo authentication
        setTimeout(() => {
            if (password === "lumina2026") {
                // In a real app, we'd set a cookie or JWT
                localStorage.setItem("admin_auth", "true");
                router.push("/admin-portal");
            } else {
                setError("Invalid administrative credentials.");
                setIsLoading(false);
            }
        }, 800);
    };

    return (
        <div className="min-h-screen bg-matte-black flex items-center justify-center px-6">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="max-w-md w-full glass p-12"
            >
                <div className="text-center mb-10">
                    <div className="w-16 h-16 bg-gold/10 border border-gold/20 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Lock className="text-gold" size={24} />
                    </div>
                    <span className="text-gold uppercase tracking-[0.4em] text-[10px] font-bold block mb-2">Restricted Access</span>
                    <h1 className="text-3xl font-serif text-white italic">Management Login</h1>
                </div>

                <form onSubmit={handleLogin} className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-white/40">Secure Access Key</label>
                        <input
                            type="password"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter administrative password"
                            className="w-full bg-white/5 border border-white/10 p-4 text-white focus:border-gold outline-none transition-colors"
                        />
                    </div>

                    {error && (
                        <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="flex items-center gap-2 text-rose-400 text-xs bg-rose-400/10 p-3 rounded border border-rose-400/20"
                        >
                            <AlertCircle size={14} />
                            {error}
                        </motion.div>
                    )}

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full py-4 bg-gold text-black uppercase tracking-widest text-sm font-bold flex items-center justify-center gap-2 hover:bg-white transition-all duration-300"
                    >
                        {isLoading ? <Loader2 className="animate-spin" size={18} /> : "Authenticate"}
                    </button>

                    <p className="text-[10px] text-white/20 text-center tracking-widest leading-loose">
                        FOR DEMO PURPOSES USE: <span className="text-gold">lumina2026</span>
                    </p>
                </form>
            </motion.div>
        </div>
    );
};

export default AdminLoginPage;
