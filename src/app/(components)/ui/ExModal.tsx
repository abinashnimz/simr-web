// src/app/(components)/ui/ExModal.tsx
"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { createPortal } from "react-dom";

interface ExModalProps {
    isOpen: boolean;
    onClose: () => void;
    title?: string;
    children: React.ReactNode;
    hideCloseButton?: boolean;
    disableBackdropClick?: boolean;
}

export const ExModal: React.FC<ExModalProps> = ({
    isOpen,
    onClose,
    title,
    children,
    hideCloseButton = false,
    disableBackdropClick = false,
}) => {
    const [mounted, setMounted] = React.useState(false);

    React.useEffect(() => {
        setMounted(true);
        return () => setMounted(false);
    }, []);

    if (!mounted) return null;

    return createPortal(
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={disableBackdropClick ? undefined : onClose}
                        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[9999] flex items-start md:items-center justify-center p-4 overflow-y-auto"
                    >
                        {/* Modal Content */}
                        <motion.div
                            initial={{ scale: 0.95, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.95, opacity: 0, y: 20 }}
                            onClick={(e) => e.stopPropagation()}
                            className="
                relative w-full max-w-md my-auto
                bg-[#1a0505] border border-[#4d1111] 
                rounded-2xl shadow-[0_0_40px_rgba(220,20,60,0.15)]
                flex flex-col max-h-[calc(100vh-2rem)]
              "
                        >
                            {/* Header */}
                            <div className="flex items-center justify-between p-5 border-b border-[#4d1111] shrink-0">
                                <h3 className="text-xl font-bold text-white tracking-wide">
                                    {title}
                                </h3>
                                {!hideCloseButton && (
                                    <button
                                        onClick={onClose}
                                        className="text-white/50 hover:text-white transition-colors p-1 rounded-md hover:bg-white/10"
                                    >
                                        <X size={20} />
                                    </button>
                                )}
                            </div>

                            {/* Body */}
                            <div className="p-6 overflow-y-auto custom-scrollbar">
                                {children}
                            </div>
                        </motion.div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>,
        document.body
    );
};