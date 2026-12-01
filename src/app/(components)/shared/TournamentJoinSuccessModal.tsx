"use client";

import React from "react";
import { ExModal } from "@/app/(components)/ui/ExModal";
import { SuccessFields } from "@/app/(data)/tournaments";
import { motion } from "framer-motion";
import { CheckCircle2, ExternalLink } from "lucide-react";

interface TournamentJoinSuccessModalProps {
    isOpen: boolean;
    onClose: () => void;
    successFields: SuccessFields;
}

export const TournamentJoinSuccessModal: React.FC<TournamentJoinSuccessModalProps> = ({
    isOpen,
    onClose,
    successFields,
}) => {
    const handleActionClick = () => {
        let url = successFields.link;
        if (!url.startsWith("http://") && !url.startsWith("https://")) {
            url = `https://${url}`;
        }
        window.open(url, "_blank");
        onClose();
    };

    return (
        <ExModal 
            isOpen={isOpen} 
            onClose={onClose} 
            title="Registration Successful"
            hideCloseButton={successFields.required}
            disableBackdropClick={successFields.required}
        >
            <div className="space-y-8 py-4 text-center">
                <div className="flex justify-center">
                    <div className="relative">
                        <motion.div 
                            initial={{ scale: 0.5, opacity: 0 }}
                            animate={{ scale: [1, 1.2, 1], opacity: 1 }}
                            transition={{ duration: 1, repeat: Infinity }}
                            className="absolute inset-0 bg-[#FE1801]/20 blur-2xl rounded-full" 
                        />
                        <motion.div
                            initial={{ scale: 0, rotate: -180 }}
                            animate={{ scale: 1, rotate: 0 }}
                            transition={{ type: "spring", stiffness: 200, damping: 15 }}
                        >
                            <CheckCircle2 className="w-20 h-20 text-[#FE1801] relative z-10" />
                        </motion.div>
                    </div>
                </div>

                <div className="space-y-3">
                    <h2 className="text-2xl font-black uppercase tracking-tight text-white">
                        You&apos;re In!
                    </h2>
                    <p className="text-gray-400 text-sm leading-relaxed max-w-xs mx-auto">
                        {successFields.message || "You have successfully registered for this tournament."}
                    </p>
                </div>

                <div className="space-y-4 pt-2">
                    <button
                        onClick={handleActionClick}
                        className="w-full text-center justify-center uppercase tracking-widest font-bold flex items-center gap-2 bg-[#25D366] hover:bg-[#128C7E] text-white py-4 rounded-xl transition-colors duration-300 text-[15px] cursor-pointer"
                    >
                        <span>{successFields.buttonText || "JOIN NOW"}</span>
                        <ExternalLink className="w-4 h-4" />
                    </button>

                    {!successFields.required && (
                        <button 
                            onClick={onClose}
                            className="text-[10px] text-gray-500 hover:text-white uppercase tracking-widest transition-colors w-full cursor-pointer"
                        >
                            Maybe Later
                        </button>
                    )}
                </div>

                {successFields.required && (
                    <p className="text-[10px] text-[#FE1801]/60 uppercase tracking-tighter italic">
                        * This step is required for further updates
                    </p>
                )}
            </div>
        </ExModal>
    );
};
