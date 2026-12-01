"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";

type Partner = {
    id: string;
    name: string;
    logo: string;
    alt?: string;
    url: string;
};

const PARTNERS: Partner[] = [
    { id: "1", name: "Playseat", logo: "/images/byClient/brand/playseat_1.png", alt: "Playseat", url: "https://www.playseat.com/" },
    { id: "2", name: "SteelSeries", logo: "/images/byClient/brand/steelseries_1.png", alt: "SteelSeries", url: "https://steelseries.com/" },
    { id: "3", name: "Lenovo", logo: "/images/byClient/brand/lrnovo.png", alt: "Lenovo", url: "https://www.lenovo.com/" },
    { id: "4", name: "Razer", logo: "/images/byClient/brand/razer.png", alt: "Razer", url: "https://www.razer.com/" }
];

export default function OurPartnerContent() {
    return (
        <div className="min-h-screen bg-[#101624] text-white pt-14 md:pt-24 pb-16 px-6 md:px-12 lg:px-24">
            <div className="max-w-6xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-16"
                >
                    <h1 className="text-4xl md:text-6xl font-bold mb-6 font-exo uppercase tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-white to-[#EF4242]">
                        Our Partners
                    </h1>
                    <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto">
                        We are proud to collaborate with leading brands in the gaming and esports industry. Together, we deliver world-class experiences to our community.
                    </p>
                </motion.div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
                    {PARTNERS.map((partner, index) => (
                        <motion.a
                            key={partner.id}
                            href={partner.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="bg-[#1A0924]/50 p-8 rounded-2xl border border-[#EF4242]/10 backdrop-blur-sm hover:border-[#EF4242]/30 transition-all duration-300 flex items-center justify-center group cursor-pointer"
                        >
                            <div className="relative w-full h-24 md:h-32 flex items-center justify-center">
                                <Image
                                    src={partner.logo}
                                    alt={partner.alt || partner.name}
                                    fill
                                    className="object-contain grayscale opacity-70 group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-300"
                                />
                            </div>
                        </motion.a>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5, duration: 0.5 }}
                    className="mt-20 text-center"
                >

                </motion.div>
            </div>
        </div>
    );
}
