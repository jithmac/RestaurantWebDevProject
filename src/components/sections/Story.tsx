"use client";

import React from "react";
import { motion } from "framer-motion";

const Story = () => {
    return (
        <section id="story" className="py-32 px-6 bg-charcoal overflow-hidden">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1 }}
                >
                    <span className="text-gold uppercase tracking-widest text-sm mb-6 block">The Heritage</span>
                    <h2 className="text-4xl md:text-6xl font-serif mb-8 leading-tight">
                        Crafting Culinary <br /> <span className="italic">Masterpieces</span> since 2012.
                    </h2>
                    <p className="text-white/60 text-lg leading-loose mb-10 max-w-lg font-light">
                        Lumina was born from a vision to blend the precision of modern art with the soul of Mediterranean flavors. Each dish is a canvas, each ingredient a stroke of genius.
                    </p>
                    <div className="grid grid-cols-2 gap-10">
                        <div>
                            <span className="text-3xl font-serif text-gold block mb-2">3★</span>
                            <span className="text-xs uppercase tracking-widest text-white/40">Michelin Recognized</span>
                        </div>
                        <div>
                            <span className="text-3xl font-serif text-gold block mb-2">500+</span>
                            <span className="text-xs uppercase tracking-widest text-white/40">Exclusive Wines</span>
                        </div>
                    </div>
                </motion.div>

                <div className="relative">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2 }}
                        className="aspect-[4/5] bg-matte-black border border-white/5 relative overflow-hidden"
                    >
                        {/* Kinetic Typography Overlay */}
                        <div className="absolute inset-0 flex items-center justify-center">
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
                                className="w-[120%] h-[120%] flex items-center justify-center opacity-10 pointer-events-none"
                            >
                                <span className="text-8xl font-serif text-white whitespace-nowrap uppercase tracking-[1em]">
                                    EXCELLENCE • PASSION • INNOVATION • ARTISTRY •
                                </span>
                            </motion.div>
                        </div>

                        <div className="absolute inset-10 border border-gold/20 flex flex-col justify-end p-8">
                            <h3 className="text-2xl font-serif text-gold italic">"Cooking is at once child's play and adult joy. And cooking with care is an act of love."</h3>
                            <p className="text-xs uppercase tracking-widest text-white/40 mt-6">— Chef Alessandro Rossi</p>
                        </div>
                    </motion.div>

                    {/* Subtle Parallax Element */}
                    <motion.div
                        whileInView={{ y: [-20, 20] }}
                        transition={{ repeat: Infinity, repeatType: "reverse", duration: 4 }}
                        className="absolute -top-10 -right-10 w-40 h-40 border border-gold/10 hidden md:block"
                    />
                </div>
            </div>
        </section>
    );
};

export default Story;
