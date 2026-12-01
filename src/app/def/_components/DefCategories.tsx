"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";


interface CategoryData {
    type: "GENERAL" | "PROFESSIONAL";
    title: string;
    age: string;
    track: string;
    tires: string;
    format: string;
    image: string;
    buttonText: string;
    // Detailed tournament information
    registrationStart?: string;
    registrationEnd?: string;
    tournamentStart?: string;
    tournamentEnd?: string;
    tuning?: string;
    weather?: string;
    qualification?: string;
    practice?: string;
    race?: string;
}

const CATEGORIES: CategoryData[] = [
    {
        type: "GENERAL",
        title: "Novice Cup",
        age: "6 - 13 Years",
        track: "Dubai Autodrome",
        tires: "Comfort Soft",
        format: "Time Trial & Sprint Race",
        image: "/images/def/novice.png",
        buttonText: "Register Your School",
        // Detailed tournament information
        registrationStart: "2nd Feb",
        registrationEnd: "28th Feb",
        tournamentStart: "1st March",
        tournamentEnd: "17th May",
        tuning: "None",
        weather: "Dry/Sunny",
        qualification: "Top 10 across UAE",
        practice: "5 minutes",
        race: "10 minutes (3 laps)"
    },
    {
        type: "GENERAL",
        title: "Rookie Cup",
        age: "14 - 21 Years",
        track: "Yas Marina Circuit",
        tires: "Comfort Soft",
        format: "10-minute qualifying + 5-lap sprint",
        image: "/images/def/rookie.png",
        buttonText: "Register Your College"
    },
    {
        type: "GENERAL",
        title: "Challenger Cup",
        age: "21+ Years",
        track: "Yas Marina Circuit",
        tires: "Racing Soft",
        format: "10-minute qualifying + 8-lap sprint",
        image: "/images/def/challenger.png",
        buttonText: "Register Your Slot"
    },
    {
        type: "PROFESSIONAL",
        title: "Pro\u00A0Esport Cup",
        age: "21+ Years",
        track: "Yas Marina Circuit",
        tires: "Racing Hard",
        format: "10-minute qualifying + 10-lap sprint",
        image: "/images/def/pro.png",
        buttonText: "Register Your Slot"
    },
];

const PRIZE_POOLS = [
    {
        title: "Novice Cup",
        prizes: [
            { place: "1st place", amount: "AED 2,500" },
            { place: "2nd place", amount: "AED 1,200" },
            { place: "3rd-4th place", amount: "AED 750 each" }
        ]
    },
    {
        title: "Rookie Cup",
        prizes: [
            { place: "1st place", amount: "AED 2,500" },
            { place: "2nd place", amount: "AED 1,250" },
            { place: "3rd-4th place", amount: "AED 750 each" }
        ]
    },
    {
        title: "Challenger Cup",
        prizes: [
            { place: "1st place", amount: "AED 5,000" },
            { place: "2nd place", amount: "AED 2,500" },
            { place: "3rd-4th place", amount: "AED 1,250 each" }
        ]
    },
    {
        title: "Pro\u00A0Esport Cup",
        prizes: [
            { place: "1st place", amount: "AED 7,500" },
            { place: "2nd place", amount: "AED 3,750" },
            { place: "3rd-4th place", amount: "AED 1,875 each" }
        ]
    },
];

export default function DefCategories() {
    const [activeTab, setActiveTab] = useState<'overview' | 'schedule' | 'rules' | 'prizes'>('overview');


    return (
        <section className="relative py-24 px-4 md:px-8 lg:px-12 bg-black text-white overflow-hidden">

            <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-crimson-900/10 via-black to-black opacity-50 pointer-events-none"></div>

            <div className="max-w-[1400px] mx-auto relative z-10">
                <div className="flex items-center justify-between mb-16">
                    <h2 className="text-4xl md:text-6xl font-black font-michroma text-white uppercase tracking-tighter">
                        DEF <span className="text-transparent bg-clip-text bg-gradient-to-r from-crimson-500 to-red-600 pr-2">NOVICE CUP</span>
                    </h2>
                    <div className="hidden md:block w-32 h-1.5 bg-crimson-600 skew-x-[-20deg]"></div>
                </div>

                <div className="w-full">
                    {CATEGORIES.filter(cat => cat.title === "Novice Cup").map((cat, index) => (
                        <div
                            key={index}
                            className="group relative flex flex-col lg:flex-row rounded-[32px] overflow-hidden bg-[#0d0d0d] border border-white/5 transition-all duration-500"
                        >
                            {/* Left Section - Tournament Overview */}
                            <div className="flex-1 p-6 md:p-8 lg:p-12">
                                {/* Tabs */}
                                <div className="flex flex-wrap gap-3 sm:gap-8 mb-8 border-b border-white/10">
                                    <button
                                        onClick={() => setActiveTab('overview')}
                                        className={`pb-4 px-2 text-sm font-bold uppercase tracking-wider transition-colors ${activeTab === 'overview'
                                            ? 'text-crimson-500 border-b-2 border-crimson-500'
                                            : 'text-white/40 hover:text-white/60'
                                            }`}
                                    >
                                        <span className="flex items-center gap-2">
                                            <span className={activeTab === 'overview' ? 'text-crimson-500' : ''}>⚙</span>
                                            Overview
                                        </span>
                                    </button>
                                    <button
                                        onClick={() => setActiveTab('schedule')}
                                        className={`pb-4 px-2 text-sm font-bold uppercase tracking-wider transition-colors ${activeTab === 'schedule'
                                            ? 'text-crimson-500 border-b-2 border-crimson-500'
                                            : 'text-white/40 hover:text-white/60'
                                            }`}
                                    >
                                        <span className="flex items-center gap-2">
                                            <span className={activeTab === 'schedule' ? 'text-crimson-500' : ''}>📅</span>
                                            Schedule
                                        </span>
                                    </button>
                                    <button
                                        onClick={() => setActiveTab('rules')}
                                        className={`pb-4 px-2 text-sm font-bold uppercase tracking-wider transition-colors ${activeTab === 'rules'
                                            ? 'text-crimson-500 border-b-2 border-crimson-500'
                                            : 'text-white/40 hover:text-white/60'
                                            }`}
                                    >
                                        <span className="flex items-center gap-2">
                                            <span className={activeTab === 'rules' ? 'text-crimson-500' : ''}>📋</span>
                                            Rules & Regulation
                                        </span>
                                    </button>
                                    <button
                                        onClick={() => setActiveTab('prizes')}
                                        className={`pb-4 px-2 text-sm font-bold uppercase tracking-wider transition-colors ${activeTab === 'prizes'
                                            ? 'text-crimson-500 border-b-2 border-crimson-500'
                                            : 'text-white/40 hover:text-white/60'
                                            }`}
                                    >
                                        <span className="flex items-center gap-2">
                                            <span className={activeTab === 'prizes' ? 'text-crimson-500' : ''}>🏆</span>
                                            Prize Pool
                                        </span>
                                    </button>
                                </div>

                                {/* Tab Content */}
                                {activeTab === 'overview' && (
                                    <>
                                        <div className="mb-8">
                                            <h3 className="text-2xl sm:text-3xl font-black font-michroma text-white uppercase tracking-tight mb-4 italic">
                                                Tournament Overview
                                            </h3>
                                            <p className="text-white/70 font-exo leading-relaxed">
                                                DEF – Novice Cup is a school-focused sim racing program designed to give students the opportunity to learn, compete, and develop real racing and esports skills through a highly advanced F1 sim racing experience. Hosted across all seven emirates of the UAE, the tournament culminates in a prestigious Grand Finale at the Dubai Esports and Games Festival 2026, celebrating the next generation of sim racing talent.
                                            </p>
                                        </div>


                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                            <div className="bg-black/40 border border-white/10 rounded-2xl p-6">
                                                <div className="text-[10px] font-bold text-crimson-500 uppercase tracking-widest mb-2">Format</div>
                                                <div className="text-lg font-bold text-white font-exo">Time Trial & Sprint Race</div>
                                            </div>
                                            <div className="bg-black/40 border border-white/10 rounded-2xl p-6">
                                                <div className="text-[10px] font-bold text-crimson-500 uppercase tracking-widest mb-2">Track</div>
                                                <div className="text-lg font-bold text-white font-exo">Dubai Autodrome</div>
                                            </div>
                                            <div className="bg-black/40 border border-white/10 rounded-2xl p-6">
                                                <div className="text-[10px] font-bold text-crimson-500 uppercase tracking-widest mb-2">Tuning</div>
                                                <div className="text-lg font-bold text-white font-exo">None</div>
                                            </div>
                                            <div className="bg-black/40 border border-white/10 rounded-2xl p-6">
                                                <div className="text-[10px] font-bold text-crimson-500 uppercase tracking-widest mb-2">Condition / Weather</div>
                                                <div className="text-lg font-bold text-white font-exo">Dry/Sunny</div>
                                            </div>
                                            <div className="bg-black/40 border border-white/10 rounded-2xl p-6">
                                                <div className="text-[10px] font-bold text-crimson-500 uppercase tracking-widest mb-2">Qualification</div>
                                                <div className="text-lg font-bold text-white font-exo">Top 10 across UAE</div>
                                            </div>
                                            <div className="bg-black/40 border border-white/10 rounded-2xl p-6">
                                                <div className="text-[10px] font-bold text-crimson-500 uppercase tracking-widest mb-2">Age Limit</div>
                                                <div className="text-lg font-bold text-white font-exo">6 - 13 years</div>
                                            </div>
                                            <div className="bg-black/40 border border-white/10 rounded-2xl p-6">
                                                <div className="text-[10px] font-bold text-crimson-500 uppercase tracking-widest mb-2">Practice</div>
                                                <div className="text-lg font-bold text-white font-exo">5 minutes</div>
                                            </div>
                                            <div className="bg-black/40 border border-white/10 rounded-2xl p-6">
                                                <div className="text-[10px] font-bold text-crimson-500 uppercase tracking-widest mb-2">Race</div>
                                                <div className="text-lg font-bold text-white font-exo">10 minutes (3 laps)</div>
                                            </div>
                                        </div>
                                    </>
                                )}

                                {activeTab === 'schedule' && (
                                    <div className="space-y-6">
                                        <h3 className="text-2xl sm:text-3xl font-black font-michroma text-white uppercase tracking-tight mb-4 italic">
                                            Tournament Schedule
                                        </h3>
                                        <div className="space-y-3 font-exo">
                                            {/* Header Row */}
                                            <div className="hidden sm:flex bg-black/60 border border-white/10 rounded-xl p-4 text-xs font-bold text-white/50 uppercase tracking-wider mb-2">
                                                <div className="flex-1">Emirate</div>
                                                <div className="flex-1">Dates</div>
                                                <div className="w-32 text-right">Working Days</div>
                                            </div>

                                            {/* Data Rows */}
                                            {[
                                                { emirate: "Dubai", date: "01 April – 16 April", days: "10 Days" },
                                                { emirate: "Sharjah", date: "20 April – 23 April", days: "4 Days" },
                                                { emirate: "Ras Al Khaimah", date: "27 April – 28 April", days: "2 Days" },
                                                { emirate: "Umm Al Quwain", date: "29 April – 30 April", days: "2 Days" },
                                                { emirate: "Fujairah", date: "04 May – 05 May", days: "2 Days" },
                                                { emirate: "Ajman", date: "06 May – 07 May", days: "2 Days" },
                                                { emirate: "Abu Dhabi", date: "11 May – 14 May", days: "4 Days" },
                                            ].map((item, idx) => (
                                                <div key={idx} className="bg-black/40 border border-white/10 rounded-2xl p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 hover:border-crimson-500/30 transition-colors">
                                                    <div className="flex-1 font-bold text-white text-lg">{item.emirate}</div>
                                                    <div className="flex-1 text-white/80">{item.date}</div>
                                                    <div className="w-32 text-crimson-500 font-bold text-right sm:text-right">{item.days}</div>
                                                </div>
                                            ))}

                                            {/* Total Row */}
                                            <div className="bg-gradient-to-r from-crimson-900/20 to-black border border-crimson-500/30 rounded-2xl p-4 sm:p-6 flex justify-between items-center mt-6">
                                                <div className="font-bold text-white uppercase tracking-widest text-sm">Total Duration</div>
                                                <div className="text-xl font-black text-white">26 School Days</div>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {activeTab === 'rules' && (
                                    <div className="space-y-6">
                                        <h3 className="text-2xl sm:text-3xl font-black font-michroma text-white uppercase tracking-tight mb-4 italic">
                                            Rules & Regulation
                                        </h3>
                                        <div className="space-y-4 text-white/70 font-exo">
                                            <div className="bg-black/40 border border-white/10 rounded-2xl p-6">
                                                <h4 className="text-crimson-500 font-bold mb-2 uppercase text-sm tracking-wider">Eligibility</h4>
                                                <p className="leading-relaxed">Participants must be between 6-13 years old and registered through their school.</p>
                                            </div>
                                            <div className="bg-black/40 border border-white/10 rounded-2xl p-6">
                                                <h4 className="text-crimson-500 font-bold mb-2 uppercase text-sm tracking-wider">Equipment</h4>
                                                <p className="leading-relaxed">All races will be conducted on standardized equipment. Personal controllers are not permitted.</p>
                                            </div>
                                            <div className="bg-black/40 border border-white/10 rounded-2xl p-6">
                                                <h4 className="text-crimson-500 font-bold mb-2 uppercase text-sm tracking-wider">Fair Play</h4>
                                                <p className="leading-relaxed">Any form of cheating, unsportsmanlike conduct, or rule violations will result in immediate disqualification.</p>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {activeTab === 'prizes' && (
                                    <div className="space-y-6">
                                        <h3 className="text-2xl sm:text-3xl font-black font-michroma text-white uppercase tracking-tight mb-4 italic">
                                            Prize Pool
                                        </h3>
                                        <div className="space-y-4">
                                            {PRIZE_POOLS.filter(pool => pool.title === "Novice Cup").map((pool) => (
                                                <div key={pool.title} className="space-y-3">
                                                    {pool.prizes.map((prize, idx) => (
                                                        <div key={idx} className="bg-black/40 border border-white/10 rounded-2xl p-6 flex justify-between items-center">
                                                            <span className={`text-sm tracking-wider uppercase font-bold ${idx === 0 ? "text-yellow-500" :
                                                                idx === 1 ? "text-gray-400" :
                                                                    "text-amber-700"
                                                                }`}>
                                                                {prize.place}
                                                            </span>
                                                            <span className="text-2xl font-bold text-white tracking-tight font-exo">
                                                                {prize.amount}
                                                            </span>
                                                        </div>
                                                    ))}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Right Section - Registration Panel */}
                            < div className="lg:w-[400px] bg-black/60 border-t lg:border-t-0 lg:border-l border-white/10 p-6 md:p-8 lg:p-12 flex flex-col" >
                                <h4 className="text-2xl font-black font-michroma text-white uppercase tracking-tight mb-8 italic">
                                    Registration
                                </h4>

                                <div className="space-y-6 mb-8">
                                    <div>
                                        <div className="text-xs text-white/40 uppercase tracking-wider mb-3 font-bold">Registration Period</div>
                                        <div className="flex justify-between items-center">
                                            <span className="text-sm text-white/50 font-exo">Starts</span>
                                            <span className="text-sm text-white font-bold font-exo">2nd Feb 2026</span>
                                        </div>
                                        <div className="flex justify-between items-center mt-2">
                                            <span className="text-sm text-white/50 font-exo">Ends</span>
                                            <span className="text-sm text-white font-bold font-exo">29th March 2026</span>
                                        </div>
                                    </div>

                                    <div className="border-t border-white/10 pt-6">
                                        <div className="text-xs text-white/40 uppercase tracking-wider mb-3 font-bold">Tournament Period</div>
                                        <div className="flex justify-between items-center">
                                            <span className="text-sm text-white/50 font-exo">Starts</span>
                                            <span className="text-sm text-white font-bold font-exo">1st April 2026</span>
                                        </div>
                                        <div className="flex justify-between items-center mt-2">
                                            <span className="text-sm text-white/50 font-exo">Ends</span>
                                            <span className="text-sm text-white font-bold font-exo">24th May 2026</span>
                                        </div>
                                    </div>

                                    <div className="flex justify-between items-center pt-6 border-t border-white/10">
                                        <span className="text-sm text-white/50 font-exo">Status</span>
                                        <span className="px-3 py-1 text-xs font-bold uppercase tracking-wider bg-green-600/20 border border-green-500/30 text-green-200 rounded-full">
                                            Upcoming
                                        </span>
                                    </div>
                                </div>

                                <div className="w-full flex items-center justify-center mb-6">
                                    <h3 className="text-3xl font-black font-michroma text-white uppercase tracking-tighter italic">
                                        Assetto Corsa
                                    </h3>
                                </div>

                                <button
                                    onClick={() => {
                                        document.getElementById('register-organization')?.scrollIntoView({ behavior: 'smooth' });
                                    }}
                                    className="relative w-full overflow-hidden rounded-xl bg-gradient-to-r from-crimson-600 to-red-600 p-[1px] group/btn cursor-pointer"
                                >
                                    <div className="relative bg-gradient-to-r from-crimson-600 to-red-600 rounded-[11px] py-4 transition-all duration-300 group-hover/btn:shadow-[0_0_30px_rgba(220,38,38,0.5)]">
                                        <span className="block text-center font-michroma text-sm uppercase tracking-widest text-white group-hover/btn:scale-105 transition-transform duration-300">
                                            Join Tournament
                                        </span>
                                    </div>
                                </button>


                            </div>
                        </div>
                    ))}
                </div>


                {/* <div className="mt-32 relative z-10">
                    <div className="mb-16">
                        <h2 className="text-4xl md:text-6xl font-black font-michroma text-white uppercase tracking-tighter mb-6">
                            Qualifications
                        </h2>
                        <p className="text-white/70 text-lg md:text-xl font-exo max-w-3xl border-l-4 border-crimson-600 pl-6">
                            Top 10 from each category gets invited to the Finals to compete in Dubai Esports & Gaming Festival.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
                        {PRIZE_POOLS.filter(pool => pool.title === "Novice Cup").map((pool, index) => (
                            <div
                                key={index}
                                className="relative group overflow-hidden rounded-3xl bg-[#0d0d0d] border border-white/5 hover:border-crimson-500/50 transition-all duration-300 hover:-translate-y-2"
                            >
                                <div className="absolute inset-0 bg-gradient-to-br from-crimson-900/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                                <div className="relative p-8 z-10">
                                    <h3 className="text-2xl font-black font-michroma text-white uppercase mb-8 pb-4 border-b border-white/10 group-hover:border-crimson-500/50 transition-colors">
                                        {pool.title.split(" ").map((word, i) => (
                                            <span key={i} className="block">
                                                {word}
                                            </span>
                                        ))}
                                    </h3>
                                    <div className="space-y-4 font-exo">
                                        {pool.prizes.map((prize, idx) => (
                                            <div key={idx} className="flex flex-col">
                                                <span className={`text-sm tracking-wider uppercase font-bold ${idx === 0 ? "text-yellow-500" : idx === 1 ? "text-gray-400" : "text-amber-700"}`}>
                                                    {prize.place}
                                                </span>
                                                <span className="text-2xl font-bold text-white tracking-tight">
                                                    {prize.amount}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div> */}


                <Link
                    href="https://www.dubaiesportsfestival.com/"
                    target="_blank"
                    className="block group mt-32 relative rounded-[40px] overflow-hidden border border-white/10 bg-[#0d0d0d] hover:border-crimson-500/50 transition-all duration-300 hover:shadow-[0_0_50px_rgba(220,38,38,0.1)]"
                >
                    <div className="absolute inset-0 bg-[url('/noise.png')] opacity-20 mix-blend-overlay"></div>
                    <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-l from-crimson-900/20 to-transparent group-hover:from-crimson-900/30 transition-all duration-300"></div>

                    <div className="relative z-10 flex flex-col md:flex-row items-center">

                        <div className="flex-1 p-8 md:p-16 flex flex-col items-start text-left gap-8">
                            <div className="space-y-8">
                                <h2 className="text-4xl md:text-5xl lg:text-6xl font-black font-michroma text-white uppercase tracking-tighter leading-tight group-hover:scale-[1.01] transition-transform duration-300">
                                    Dubai Esports & <br />
                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-crimson-500 to-red-600 pr-2">Games Festival 2026</span>
                                </h2>
                                <p className="text-lg text-white/80 font-exo leading-relaxed max-w-2xl">
                                    Dubai Esports and Games Festival 2026 (DEF) is leveling up the gaming scene with 4 days of non-stop excitement, epic events, and unforgettable experiences! Get ready for the ultimate celebration of gaming.
                                </p>
                                <span className="inline-block mt-4 text-crimson-500 font-bold tracking-widest uppercase text-sm border-b border-crimson-500/0 group-hover:border-crimson-500 transition-all">
                                    Visit Official Website →
                                </span>
                            </div>
                        </div>


                        <div className="relative w-full md:w-1/2 h-64 md:h-auto min-h-[300px] md:min-h-[500px] flex items-center justify-center pointer-events-none overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-r from-[#0d0d0d] via-transparent to-transparent z-10"></div>
                            <Image
                                src="/images/def/aboutdef.jpg"
                                alt="DEF 2025 Atmosphere"
                                fill
                                className="object-cover group-hover:scale-105 transition-transform duration-500"
                                sizes="(max-width: 768px) 100vw, 50vw"
                            />
                        </div>
                    </div>
                </Link>
            </div >
        </section >
    );
}

function TableRow({ label, value, isLast = false, highlight = false, className = "" }: { label: string; value: string; isLast?: boolean, highlight?: boolean, className?: string }) {
    return (
        <div className={`flex text-sm group/row hover:bg-white/5 transition-colors duration-200 ${!isLast ? "border-b border-white/5" : ""} ${className}`}>
            <div className="w-[35%] py-4 px-4 font-bold text-white/50 bg-[#0a0a0a] flex items-center justify-start text-left uppercase text-[11px] tracking-widest group-hover/row:text-crimson-500 transition-colors">
                {label}
            </div>
            <div className={`w-[65%] py-4 px-4 flex items-center justify-start text-left font-exo leading-tight transition-colors
                ${highlight ? "text-white font-bold text-base" : "text-white/80 text-sm"}
            `}>
                {value}
            </div>
        </div>
    );
}


