"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const categories = ["Starters", "Main Course", "Signature", "Desserts", "Wines"];

const menuItems = [
    {
        name: "Hand-Dived Scallops",
        price: "£28",
        description: "Cauliflower puree, pancetta, green apple.",
        category: "Starters",
        featured: true
    },
    {
        name: "Beef Tartare",
        price: "£24",
        description: "Confit egg yolk, mustard seeds, sourdough crisp.",
        category: "Starters",
        featured: false
    },
    {
        name: "Wild Mushroom Gyoza",
        price: "£22",
        description: "Truffle dashi, pickled shimeji.",
        category: "Starters",
        featured: false
    },
    {
        name: "Dover Sole",
        price: "£48",
        description: "Brown butter, capers, lemon, parsley.",
        category: "Main Course",
        featured: true
    },
    {
        name: "Corn-Fed Chicken",
        price: "£36",
        description: "Morels, asparagus, vin jaune sauce.",
        category: "Main Course",
        featured: false
    },
    {
        name: "A5 Wagyu Striploin",
        price: "£145",
        description: "Kagoshima Wagyu, root vegetable pavé.",
        category: "Signature",
        featured: true
    },
    {
        name: "Valrhona Chocolate",
        price: "£18",
        description: "70% Dark chocolate, hazelnut praline, gold.",
        category: "Desserts",
        featured: true
    },
    {
        name: "Tarte Tatin",
        price: "£16",
        description: "Caramelized apples, Tahitian vanilla bean ice cream.",
        category: "Desserts",
        featured: false
    },
];

const MenuPage = () => {
    const [activeCategory, setActiveCategory] = useState("Signature");

    const filteredItems = menuItems.filter(item =>
        activeCategory === "All" ? true : item.category === activeCategory
    );

    return (
        <div className="pt-32 pb-20 px-6 bg-matte-black min-h-screen">
            <div className="max-w-7xl mx-auto">
                <header className="mb-20">
                    <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-gold uppercase tracking-[0.4em] text-xs font-bold block mb-4"
                    >
                        Culinary Experience
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-5xl md:text-7xl font-serif text-white mb-10"
                    >
                        The <span className="text-gold italic">Menu</span>
                    </motion.h1>

                    <div className="flex flex-wrap gap-6 border-b border-white/5 pb-8">
                        {categories.map((cat, i) => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={cn(
                                    "text-xs uppercase tracking-widest transition-all duration-300 relative py-2",
                                    activeCategory === cat ? "text-gold" : "text-white/40 hover:text-white"
                                )}
                            >
                                {cat}
                                {activeCategory === cat && (
                                    <motion.div
                                        layoutId="activeCat"
                                        className="absolute -bottom-[1px] left-0 right-0 h-[1px] bg-gold"
                                    />
                                )}
                            </button>
                        ))}
                    </div>
                </header>

                {/* Bento Grid Layout */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <AnimatePresence mode="popLayout">
                        {filteredItems.map((item, index) => (
                            <motion.div
                                key={item.name}
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.5 }}
                                className={cn(
                                    "p-8 border border-white/5 glass hover:border-gold/30 transition-colors group",
                                    item.featured ? "md:col-span-2 md:row-span-1" : "col-span-1"
                                )}
                            >
                                <div className="flex justify-between items-start mb-6">
                                    <h3 className="text-2xl font-serif text-white group-hover:text-gold transition-colors">
                                        {item.name}
                                    </h3>
                                    <span className="text-gold font-serif text-xl">{item.price}</span>
                                </div>
                                <p className="text-white/50 text-sm leading-relaxed max-w-md">
                                    {item.description}
                                </p>

                                {item.featured && (
                                    <div className="mt-8 pt-6 border-t border-white/5 flex items-center space-x-4">
                                        <span className="text-[10px] uppercase tracking-[0.3em] text-gold font-bold">Chef's Signature</span>
                                        <div className="h-[1px] flex-1 bg-white/5" />
                                    </div>
                                )}
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>

                {/* Museumcore Section */}
                <section className="mt-40 grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
                    <div className="order-2 md:order-1">
                        <div className="aspect-square bg-charcoal border border-white/5 flex items-center justify-center p-12">
                            <div className="text-center">
                                <p className="text-gold font-serif text-3xl italic mb-6">"Ingredients are the ink, <br /> the stove is the press, <br /> the chef is the writer."</p>
                                <p className="text-xs uppercase tracking-[0.5em] text-white/30">— The Philosophy</p>
                            </div>
                        </div>
                    </div>
                    <div className="order-1 md:order-2">
                        <h2 className="text-4xl font-serif text-white mb-8">Purity of Flavor</h2>
                        <p className="text-white/50 leading-loose font-light">
                            Our menu is a seasonal dialogue between the land and the sea. We source only the finest organic produce from micro-farms across the UK and sustainable fisheries in the North Sea.
                        </p>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default MenuPage;
