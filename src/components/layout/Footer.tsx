import React from "react";
import Link from "next/link";

const Footer = () => {
    return (
        <footer className="bg-matte-black border-t border-white/10 py-20 px-6">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
                <div className="col-span-1 md:col-span-2">
                    <h2 className="text-3xl font-serif text-gold tracking-widest mb-6">LUMINA</h2>
                    <p className="text-white/50 max-w-sm leading-loose">
                        An exclusive modern dining experience where art meets gastronomy. Located in the heart of London's Mayfair district.
                    </p>
                </div>

                <div>
                    <h3 className="text-gold uppercase tracking-widest text-sm font-bold mb-6">Explore</h3>
                    <ul className="space-y-4">
                        <li><Link href="/menu" className="text-white/70 hover:text-white transition-colors">The Menu</Link></li>
                        <li><Link href="/#story" className="text-white/70 hover:text-white transition-colors">Our Story</Link></li>
                        <li><Link href="/reserve" className="text-white/70 hover:text-white transition-colors">Reserve</Link></li>
                        <li><Link href="/contact" className="text-white/70 hover:text-white transition-colors">Contact</Link></li>
                        <li><Link href="/admin-login" className="text-white/20 hover:text-gold transition-colors text-[10px] uppercase tracking-widest mt-4 block">Admin Portal</Link></li>
                    </ul>
                </div>

                <div>
                    <h3 className="text-gold uppercase tracking-widest text-sm font-bold mb-6">Connect</h3>
                    <ul className="space-y-4">
                        <li className="text-white/70">12 Bruton St, London W1J 6QA</li>
                        <li className="text-white/70">+44 20 7123 4567</li>
                        <li className="text-white/70">reservations@lumina-dining.com</li>
                    </ul>
                </div>
            </div>

            <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 flex flex-col md:row justify-between items-center text-xs text-white/30 tracking-widest uppercase">
                <p>&copy; 2026 LUMINA RESTAURANT GROUP. ALL RIGHTS RESERVED.</p>
                <div className="flex space-x-8 mt-4 md:mt-0">
                    <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
                    <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
