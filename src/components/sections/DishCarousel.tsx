"use client";

import React from "react";
import { motion } from "framer-motion";

const dishes = [
    {
        title: "Black Truffle Risotto",
        description: "Acquerello rice, seasonal black truffle, gold leaf.",
        price: "£42",
        image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?q=80&w=800&auto=format&fit=crop"
    },
    {
        title: "Wagyu A5 Striploin",
        description: "Kagoshima Wagyu, smoked parsnip puree, jus corsé.",
        price: "£125",
        image: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800&auto=format&fit=crop"
    },
    {
        title: "Lobster Thermidor",
        description: "Native blue lobster, cognac cream, gruyère crust.",
        price: "£64",
        image: "https://images.unsplash.com/photo-1553163147-622ab578d844?q=80&w=800&auto=format&fit=crop"
    },
    {
        title: "Gilt-Head Bream",
        description: "Wild sea bream, saffron potatoes, fennel foam.",
        price: "£38",
        image: "https://images.unsplash.com/photo-1534604973900-c41ab4c5e636?q=80&w=800&auto=format&fit=crop"
    }
];

const DishCarousel = () => {
    return (
        <section className="py-32 px-6 bg-matte-black overflow-hidden relative">
            <div className="max-w-7xl mx-auto mb-20 text-center">
                <motion.span
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    className="text-gold uppercase tracking-widest text-sm mb-4 block"
                >
                    Signature Selections
                </motion.span>
                <h2 className="text-4xl md:text-6xl font-serif">The Chef's <span className="italic">Canvas</span></h2>
            </div>

            <div className="flex space-x-8 overflow-x-auto pb-12 scrollbar-hide px-6 md:px-0">
                {dishes.map((dish, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.9, y: 50 }}
                        whileInView={{ opacity: 1, scale: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.2, duration: 0.8 }}
                        className="min-w-[300px] md:min-w-[450px] aspect-[4/5] relative group overflow-hidden border border-white/5"
                    >
                        <div
                            className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110"
                            style={{ backgroundImage: `url(${dish.image})` }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80" />

                        <div className="absolute inset-0 p-8 flex flex-col justify-end">
                            <span className="text-gold font-serif text-2xl mb-2">{dish.price}</span>
                            <h3 className="text-2xl font-serif text-white mb-2">{dish.title}</h3>
                            <p className="text-white/60 text-sm max-w-[250px] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                {dish.description}
                            </p>

                            <div className="w-0 group-hover:w-full h-[1px] bg-gold mt-6 transition-all duration-500" />
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Decorative Blur */}
            <div className="absolute top-1/2 -right-20 w-96 h-96 bg-gold/5 blur-[120px] rounded-full" />
        </section>
    );
};

export default DishCarousel;
