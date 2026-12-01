"use client";

import React from "react";

const getEmbedUrl = (url: string | undefined) => {
    if (!url) return "";
    let embedUrl = "";
    const videoIdMatch = url.match(/(?:youtube\.com\/(?:watch\?v=|live\/)|youtu\.be\/)([^?&]+)/);
    if (videoIdMatch) {
        embedUrl = `https://www.youtube.com/embed/${videoIdMatch[1]}`;
    }
    else if (url.includes('/embed/')) {
        embedUrl = url;
    }

    if (!embedUrl) {
        if (url.includes('youtube.com') || url.includes('youtu.be')) {
            return "";
        }
        return url;
    }
    const separator = embedUrl.includes('?') ? '&' : '?';
    const newParams = [];
    if (!embedUrl.includes('autoplay=')) newParams.push('autoplay=1');
    if (!embedUrl.includes('mute=')) newParams.push('mute=1');

    return newParams.length > 0 ? `${embedUrl}${separator}${newParams.join('&')}` : embedUrl;
};

export default function LivePage() {
    const embedUrl = getEmbedUrl(process.env.NEXT_PUBLIC_LIVE_STREAM_URL);

    return (
        <div className="md:min-h-screen pt-14 md:pt-24 pb-12 bg-black/80 bg-(image:--features-bg) bg-cover bg-center bg-no-repeat bg-blend-darken">
            <div className="max-w-[1400px] mx-auto px-4">
                {/* Live Indicator Badge */}
                <div className="flex items-center gap-3 mb-6">
                    <span className="flex h-3 w-3 relative">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-red-600"></span>
                    </span>
                    <span className="text-red-500 font-black tracking-widest text-lg uppercase">Live Event</span>
                </div>

                {/* Video Container with Animated Gaming Border */}
                <div className="relative w-full aspect-video rounded-2xl overflow-hidden p-1 bg-linear-to-r from-red-600 via-purple-600 to-red-600 bg-size-[200%_100%] animate-[gradient_3s_ease_infinite] shadow-[0_0_30px_rgba(220,38,38,0.5)]">
                    {/* Inner container */}
                    <div className="relative w-full h-full rounded-xl overflow-hidden bg-black">
                        {embedUrl ? (
                            <iframe
                                className="w-full h-full"
                                src={embedUrl}
                                title="YouTube video player"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; compute-pressure"
                                referrerPolicy="strict-origin-when-cross-origin"
                                allowFullScreen
                            />
                        ) : (
                            <div className="w-full h-full flex items-center justify-center text-white/50">
                                No stream available
                            </div>
                        )}
                    </div>

                    {/* Corner accents */}
                    <div className="absolute top-0 left-0 w-16 h-16 border-t-4 border-l-4 border-red-500 rounded-tl-2xl"></div>
                    <div className="absolute top-0 right-0 w-16 h-16 border-t-4 border-r-4 border-red-500 rounded-tr-2xl"></div>
                    <div className="absolute bottom-0 left-0 w-16 h-16 border-b-4 border-l-4 border-red-500 rounded-bl-2xl"></div>
                    <div className="absolute bottom-0 right-0 w-16 h-16 border-b-4 border-r-4 border-red-500 rounded-br-2xl"></div>
                </div>
            </div>

            {/* Add custom keyframe animation */}
            <style jsx>{`
                @keyframes gradient {
                    0%, 100% {
                        background-position: 0% 50%;
                    }
                    50% {
                        background-position: 100% 50%;
                    }
                }
            `}</style>
        </div>
    );
}
