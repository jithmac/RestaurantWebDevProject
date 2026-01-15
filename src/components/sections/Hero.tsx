"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

const Hero = () => {
    return (
        <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
            {/* Background Image with Parallax Effect */}
            <motion.div
                initial={{ scale: 1.1 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="absolute inset-0 z-0"
            >
                <Image
                    src="/hero-bg.png"
                    alt="Luxury Restaurant Interior"
                    fill
                    className="object-cover brightness-50"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-matte-black/20 to-matte-black" />
            </motion.div>

            {/* Hero Content */}
            <div className="relative z-10 text-center px-6">
                <motion.span
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                    className="text-gold uppercase tracking-[0.5em] text-xs md:text-sm mb-4 block font-bold"
                >
                    Welcome to Excellence
                </motion.span>

                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7, duration: 0.8 }}
                    className="text-5xl md:text-8xl font-serif mb-8 max-w-4xl mx-auto leading-tight"
                >
                    Gastronomy <br /> Meerts <span className="text-gold">Art</span>
                </motion.h1>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.2, duration: 1 }}
                    className="flex flex-col md:flex-row items-center justify-center gap-6"
                >
                    <Link
                        href="/reserve"
                        className="px-10 py-4 bg-gold text-black uppercase tracking-widest text-sm font-bold hover:bg-white transition-all duration-300 transform hover:scale-105"
                    >
                        Book a Table
                    </Link>
                    <Link
                        href="/menu"
                        className="px-10 py-4 border border-white/20 hover:border-gold glass uppercase tracking-widest text-sm font-bold transition-all duration-300"
                    >
                        Explore Menu
                    </Link>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/30"
            >
                <div className="w-[1px] h-20 bg-gradient-to-b from-gold/50 to-transparent mx-auto" />
            </motion.div>
        </section>
    );
};

export default Hero;
