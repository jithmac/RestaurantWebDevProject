"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function NotFound() {
    return (
        <div className="min-h-screen bg-matte-black flex items-center justify-center px-6">
            <div className="text-center">
                <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-gold uppercase tracking-[0.5em] text-xs font-bold block mb-4"
                >
                    Error 404
                </motion.span>
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-6xl md:text-8xl font-serif text-white mb-8"
                >
                    Lost in <span className="text-gold italic">Taste</span>
                </motion.h1>
                <p className="text-white/40 mb-12 max-w-md mx-auto leading-loose">
                    The page you are looking for has been moved or doesn't exist. Let us guide you back to the main experience.
                </p>
                <Link
                    href="/"
                    className="px-12 py-4 border border-gold text-gold uppercase tracking-widest text-sm font-bold hover:bg-gold hover:text-black transition-all duration-300"
                >
                    Return to Lumina
                </Link>
            </div>

            {/* Decorative */}
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-gold/5 rounded-full" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-gold/5 rounded-full" />
            </div>
        </div>
    );
}
