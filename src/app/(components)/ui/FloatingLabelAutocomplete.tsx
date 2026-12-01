"use client";

import React, { useState, useEffect, useRef } from "react";
import { Loader2 } from "lucide-react";
import { FloatingLabelInput } from "./FloatingLabelInput";

interface FloatingLabelAutocompleteProps extends Omit<React.ComponentProps<typeof FloatingLabelInput>, "onChange"> {
    onSearch: (query: string) => Promise<string[]>;
    onChange: (value: string) => void;
    debounceMs?: number;
}

export const FloatingLabelAutocomplete: React.FC<FloatingLabelAutocompleteProps> = ({
    onSearch,
    onChange,
    value,
    debounceMs = 300,
    ...props
}) => {
    const [suggestions, setSuggestions] = useState<string[]>([]);
    const [loading, setLoading] = useState(false);
    const [showSuggestions, setShowSuggestions] = useState(false);

    const containerRef = useRef<HTMLDivElement>(null);
    const debounceTimerInfo = useRef<NodeJS.Timeout | null>(null);

    // Close suggestions when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
                setShowSuggestions(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    // Cleanup debounce timer on unmount to prevent memory leak
    useEffect(() => {
        return () => {
            if (debounceTimerInfo.current) {
                clearTimeout(debounceTimerInfo.current);
            }
        };
    }, []);

    const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
        if (props.onFocus) {
            props.onFocus(e);
        }

        // Trigger search immediately on focus with current value
        const query = (value as string) || "";
        triggerSearch(query);
    };

    const triggerSearch = async (query: string) => {
        setLoading(true);
        try {
            const results = await onSearch(query);
            setSuggestions(results);
            setShowSuggestions(results.length > 0);
        } catch (err) {
            console.error("Autocomplete search error:", err);
            setSuggestions([]);
        } finally {
            setLoading(false);
        }
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const query = e.target.value;
        onChange(query);

        if (debounceTimerInfo.current) {
            clearTimeout(debounceTimerInfo.current);
        }

        debounceTimerInfo.current = setTimeout(() => {
            triggerSearch(query);
        }, debounceMs);
    };

    const handleSelect = (item: string) => {
        onChange(item);
        setShowSuggestions(false);
        setSuggestions([]);
    };

    return (
        <div className="relative" ref={containerRef}>
            <FloatingLabelInput
                {...props}
                value={value}
                onChange={handleInputChange}
                onFocus={handleFocus}
                autoComplete="off"
                endAdornment={
                    loading ? (
                        <div className="absolute right-3 top-3">
                            <Loader2 className="animate-spin w-4 h-4 text-crimson-500" />
                        </div>
                    ) : props.endAdornment
                }
            />

            {showSuggestions && suggestions.length > 0 && (
                <ul className="absolute z-50 w-full mt-1 bg-black/90 border border-white/10 rounded-md shadow-xl max-h-60 overflow-y-auto backdrop-blur-md">
                    {suggestions.map((item, index) => (
                        <li
                            key={index}
                            onClick={() => handleSelect(item)}
                            className="px-4 py-3 text-white hover:bg-white/10 cursor-pointer transition-colors text-sm border-b border-white/5 last:border-none"
                        >
                            {item}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};
