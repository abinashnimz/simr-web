"use client";

import React from "react";
import { ChevronDown, Calendar, Check, Loader2 } from "lucide-react";

export interface DateOption {
    value: string;
    disabled?: boolean;
}

interface FloatingLabelDatePickerProps {
    label: string;
    error?: string;
    id?: string;
    className?: string;
    value?: string;
    onChange?: (value: string) => void;
    options: DateOption[];
    loading?: boolean;
    disabled?: boolean;
}

export const FloatingLabelDatePicker = React.forwardRef<HTMLDivElement, FloatingLabelDatePickerProps>(
    ({ label, error, id, className, value, onChange, options, loading, disabled }, ref) => {
        const [isOpen, setIsOpen] = React.useState(false);
        const containerRef = React.useRef<HTMLDivElement>(null);
        const hasValue = value !== "" && value !== undefined && value !== null;

        // Close dropdown when clicking outside
        React.useEffect(() => {
            const handleClickOutside = (event: MouseEvent) => {
                if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
                    setIsOpen(false);
                }
            };

            if (isOpen) {
                document.addEventListener("mousedown", handleClickOutside);
            }
            return () => {
                document.removeEventListener("mousedown", handleClickOutside);
            };
        }, [isOpen]);

        const handleToggle = () => {
            if (!disabled) {
                setIsOpen(!isOpen);
            }
        };

        const handleSelect = (dateValue: string) => {
            onChange?.(dateValue);
            setIsOpen(false);
        };

        const [currentMonthIndex, setCurrentMonthIndex] = React.useState(0);

        // Group options by month
        const groupedOptions = React.useMemo(() => {
            const groups: { month: string; options: DateOption[] }[] = [];

            options.forEach((opt) => {
                const date = new Date(opt.value);
                const monthYear = date.toLocaleString('default', { month: 'long', year: 'numeric' });

                let group = groups.find(g => g.month === monthYear);
                if (!group) {
                    group = { month: monthYear, options: [] };
                    groups.push(group);
                }
                group.options.push(opt);
            });

            return groups;
        }, [options]);

        // Reset to month of selected value or first month when opening
        React.useEffect(() => {
            if (isOpen && value) {
                const date = new Date(value);
                const monthYear = date.toLocaleString('default', { month: 'long', year: 'numeric' });
                const index = groupedOptions.findIndex(g => g.month === monthYear);
                if (index !== -1) setCurrentMonthIndex(index);
            } else if (isOpen) {
                setCurrentMonthIndex(0);
            }
        }, [isOpen, value, groupedOptions]);

        const handleNextMonth = (e: React.MouseEvent) => {
            e.stopPropagation();
            if (currentMonthIndex < groupedOptions.length - 1) {
                setCurrentMonthIndex(prev => prev + 1);
            }
        };

        const handlePrevMonth = (e: React.MouseEvent) => {
            e.stopPropagation();
            if (currentMonthIndex > 0) {
                setCurrentMonthIndex(prev => prev - 1);
            }
        };

        const currentGroup = groupedOptions[currentMonthIndex];

        return (
            <div ref={containerRef} className={`relative group ${className || ""}`}>
                {/* Hidden input for form compatibility */}
                <input type="hidden" name={id} value={value || ""} />

                {/* Trigger Area */}
                <div
                    ref={ref}
                    role="combobox"
                    aria-expanded={isOpen}
                    aria-haspopup="grid"
                    tabIndex={disabled ? -1 : 0}
                    onClick={handleToggle}
                    style={{
                        border: 'none',
                        outline: 'none',
                        boxShadow: 'none',
                    }}
                    className={`peer w-full h-[50px] flex items-center bg-transparent rounded-md px-3 pr-10 text-white z-10 relative cursor-pointer
                     border-0! outline-none! ring-0! shadow-none! focus:outline-none
                     ${!hasValue ? "text-transparent" : "text-white"}
                     ${disabled ? "opacity-50 cursor-not-allowed" : ""}`}
                >
                    <span className={!hasValue ? "text-transparent" : "text-white"}>
                        {value}
                    </span>
                </div>

                {/* Custom dropdown arrow */}
                <div className={`absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none z-20 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}>
                    <ChevronDown
                        className={`w-5 h-5 transition-colors duration-300 ${isOpen ? "text-crimson-500" : "text-white/50"}`}
                    />
                </div>

                {/* Calendar Grid Dropdown */}
                {isOpen && (
                    <div
                        className="absolute top-full left-0 right-0 mt-3 bg-black/90 backdrop-blur-xl border border-white/10 rounded-xl shadow-[0_10px_50px_rgba(0,0,0,0.8),0_0_20px_rgba(220,20,60,0.1)] z-50 p-4 min-w-[280px] max-h-[250px] overflow-y-auto animate-in fade-in zoom-in-95 duration-200"
                    >
                        {loading ? (
                            <div className="flex flex-col items-center justify-center gap-3 text-white/50 py-8">
                                <Loader2 className="animate-spin w-8 h-8 text-crimson-500" />
                                <span className="text-sm tracking-wider font-light">SYNCING DATES...</span>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {currentGroup && (
                                    <>
                                        {/* Month Navigation */}
                                        <div className="flex items-center justify-between mb-2 border-b border-white/10 pb-2">
                                            <button
                                                type="button"
                                                onClick={handlePrevMonth}
                                                disabled={currentMonthIndex === 0}
                                                className="p-1 hover:bg-white/10 rounded-md transition-colors disabled:opacity-30 disabled:hover:bg-transparent text-white"
                                            >
                                                <ChevronDown className="w-5 h-5 rotate-90" />
                                            </button>

                                            <h4 className="text-sm font-bold text-crimson-500 uppercase tracking-widest text-center">
                                                {currentGroup.month}
                                            </h4>

                                            <button
                                                type="button"
                                                onClick={handleNextMonth}
                                                disabled={currentMonthIndex === groupedOptions.length - 1}
                                                className="p-1 hover:bg-white/10 rounded-md transition-colors disabled:opacity-30 disabled:hover:bg-transparent text-white"
                                            >
                                                <ChevronDown className="w-5 h-5 -rotate-90" />
                                            </button>
                                        </div>

                                        {/* Days Grid */}
                                        <div className="grid grid-cols-4 gap-2">
                                            {currentGroup.options.map((opt) => {
                                                const isSelected = value === opt.value;
                                                const dateObj = new Date(opt.value);
                                                const day = dateObj.getDate();
                                                const weekday = dateObj.toLocaleDateString('en-US', { weekday: 'short' }).toUpperCase();

                                                return (
                                                    <button
                                                        key={opt.value}
                                                        type="button"
                                                        disabled={opt.disabled}
                                                        onClick={() => handleSelect(opt.value)}
                                                        className={`
                                                            relative p-2 rounded-lg border text-[10px] font-medium transition-all duration-300 flex flex-col items-center justify-center gap-0.5 min-h-[50px] group/btn
                                                            ${opt.disabled
                                                                ? "bg-white/5 border-white/5 text-white/20 cursor-not-allowed opacity-50"
                                                                : isSelected
                                                                    ? "bg-crimson-600/20 border-crimson-500 text-white shadow-[0_0_20px_rgba(220,20,60,0.4)]"
                                                                    : "bg-white/5 border-white/10 text-gray-400 hover:bg-white/10 hover:border-crimson-500/50 hover:text-white hover:shadow-[0_0_15px_rgba(220,20,60,0.2)]"
                                                            }
                                                        `}
                                                    >
                                                        {/* Simplified visual */}
                                                        {/* <Calendar size={12} className={`mb-1 transition-colors duration-300 ${isSelected ? "text-crimson-400" : "text-gray-500 group-hover/btn:text-crimson-400"}`} /> */}

                                                        <span className="text-[10px] opacity-70">{weekday}</span>
                                                        <span className="text-base font-bold">{day}</span>

                                                        {/* <span className="tracking-wide hidden">{opt.value}</span> */}

                                                        {/* Selection Indicator */}
                                                        {isSelected && (
                                                            <div className="absolute top-1 right-1">
                                                                <div className="w-1 h-1 rounded-full bg-crimson-500 shadow-[0_0_8px_currentColor]"></div>
                                                            </div>
                                                        )}
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    </>
                                )}

                                {!/* Fallback if no options */ currentGroup && (
                                    <div className="text-center text-white/30 text-xs py-4">No dates available</div>
                                )}
                            </div>
                        )}
                    </div>
                )}

                {/* Fieldset border */}
                <fieldset aria-hidden="true" className={`absolute inset-0 -top-2.5 border rounded-lg pointer-events-none transition-all duration-300
                     peer-focus:border-crimson-500 peer-focus:shadow-[0_0_10px_rgba(220,20,60,0.2)]
                     ${isOpen ? "border-crimson-500 shadow-[0_0_10px_rgba(220,20,60,0.2)]" : ""}
                     ${!isOpen && error ? "border-crimson-500" : !isOpen ? "border-white/15" : ""}
                     px-2`}
                >
                    <legend className={`block w-auto text-xs transition-all duration-300 whitespace-nowrap
                       ${(hasValue || isOpen) ? "max-w-full px-1 h-0" : "max-w-0 px-0 h-0 hidden"}
                       ${isOpen ? "max-w-full px-1 h-0 block" : ""}`}
                    >
                        <span className="opacity-0 text-xs">{label}</span>
                    </legend>
                </fieldset>

                {/* Floating label */}
                <label
                    htmlFor={id}
                    onClick={handleToggle}
                    className={`absolute transition-all duration-300 px-1 cursor-pointer
                     ${hasValue || isOpen
                            ? "-top-[15px] left-2 text-xs text-crimson-500 bg-[#16031a]" // Using specific bg from Auth
                            : "top-2.5 left-3 text-sm text-white/50 pointer-events-none"
                        }
                     ${error ? "text-crimson-500" : ""}`}
                >
                    {label}
                </label>

                {error && <p className="text-xs text-crimson-500 mt-2">{error}</p>}
            </div>
        );
    }
);

FloatingLabelDatePicker.displayName = "FloatingLabelDatePicker";
