"use client";

import React from "react";
import { ChevronDown, X } from "lucide-react";
import countries from "world-countries";

interface Country {
    name: string;
    code: string;
}

interface FloatingLabelCountriesProps
    extends Omit<
        React.InputHTMLAttributes<HTMLInputElement>,
        "value" | "onChange"
    > {
    label: string;
    value?: string;
    error?: string;
    priorityCountries?: string[];
    onChange?: (value: string) => void;
}

const allCountries: Country[] = countries
    .map((country: any) => ({
        name: country.name.common,
        code: country.cca2,
    }))
    .sort((a, b) => a.name.localeCompare(b.name));

export const FloatingLabelCountries = React.forwardRef<
    HTMLInputElement,
    FloatingLabelCountriesProps
>(
    (
        {
            label,
            error,
            id,
            className,
            value,
            priorityCountries = [],
            onChange,
            disabled,
            name,
            ...props
        },
        ref
    ) => {
        const [isOpen, setIsOpen] = React.useState(false);
        const [searchQuery, setSearchQuery] = React.useState("");

        const containerRef = React.useRef<HTMLDivElement>(null);
        const comboboxRef = React.useRef<HTMLInputElement>(null);

        const selectedValue = String(value ?? "");
        const hasValue = selectedValue !== "";

        /*
         * The selected value is stored as:
         * "India - IN"
         */
        const selectedCountry = React.useMemo(() => {
            return allCountries.find(
                (country) =>
                    `${country.name} - ${country.code}` === selectedValue
            );
        }, [selectedValue]);

        /*
         * Preserve the exact order provided in priorityCountries.
         * Remaining countries are sorted alphabetically.
         */
        const orderedCountries = React.useMemo(() => {
            const countryMap = new Map(
                allCountries.map((country) => [country.name, country])
            );

            const priority = priorityCountries
                .map((countryName) => countryMap.get(countryName))
                .filter(
                    (country): country is Country => country !== undefined
                );

            const priorityNames = new Set(
                priority.map((country) => country.name)
            );

            const remaining = allCountries.filter(
                (country) => !priorityNames.has(country.name)
            );

            return [...priority, ...remaining];
        }, [priorityCountries]);

        const filteredOptions = React.useMemo(() => {
            const query = searchQuery.toLowerCase().trim();

            if (!query) {
                return orderedCountries;
            }

            return orderedCountries.filter(
                (country) =>
                    country.name.toLowerCase().includes(query) ||
                    country.code.toLowerCase().includes(query)
            );
        }, [orderedCountries, searchQuery]);

        const handleToggle = () => {
            if (disabled) return;

            setIsOpen((previous) => !previous);
        };

        const handleClearSearch = () => {
            setSearchQuery("");
            comboboxRef.current?.focus();
        };

        const handleSelect = (country: Country) => {
            const countryValue = `${country.name} - ${country.code}`;

            onChange?.(countryValue);
            setSearchQuery("");
            setIsOpen(false);
        };

        const handleKeyDown = (
            event: React.KeyboardEvent<HTMLInputElement>
        ) => {
            if (event.key === "Escape") {
                setIsOpen(false);
                setSearchQuery("");
            }

            if (event.key === "Enter") {
                event.preventDefault();

                if (filteredOptions.length === 1) {
                    handleSelect(filteredOptions[0]);
                }
            }
        };

        React.useEffect(() => {
            const handleOutsideClick = (event: MouseEvent) => {
                if (
                    containerRef.current &&
                    !containerRef.current.contains(event.target as Node)
                ) {
                    setIsOpen(false);
                    setSearchQuery("");
                }
            };

            document.addEventListener("mousedown", handleOutsideClick);

            return () => {
                document.removeEventListener(
                    "mousedown",
                    handleOutsideClick
                );
            };
        }, []);

        React.useEffect(() => {
            if (isOpen) {
                comboboxRef.current?.focus();
            }
        }, [isOpen]);

        const displayValue =
            searchQuery !== ""
                ? searchQuery
                : hasValue
                    ? selectedCountry?.name || selectedValue
                    : "";

        return (
            <div
                ref={containerRef}
                className={`relative group ${className || ""}`}
            >
                {/* Hidden input for form compatibility */}
                <input
                    type="hidden"
                    name={name || id}
                    value={selectedValue}
                />

                {/* Custom select trigger */}
                <div
                    onClick={handleToggle}
                    className={`peer w-full bg-transparent rounded-md px-3 py-3 pr-10 text-white z-10 relative cursor-text
                        border-0! outline-none! ring-0! shadow-none! focus-within:outline-none
                        flex items-center gap-2 min-h-[50px]
                        ${disabled ? "opacity-50 cursor-not-allowed" : ""}`}
                >
                    <input
                        ref={(node) => {
                            if (typeof ref === "function") {
                                ref(node);
                            } else if (ref) {
                                ref.current = node;
                            }

                            comboboxRef.current = node;
                        }}
                        id={id}
                        type="text"
                        role="combobox"
                        aria-expanded={isOpen}
                        aria-haspopup="listbox"
                        aria-controls={`${id}-listbox`}
                        aria-invalid={!!error}
                        disabled={disabled}
                        value={displayValue}
                        onChange={(event) => {
                            setSearchQuery(event.target.value);

                            if (hasValue) {
                                onChange?.("");
                            }

                            if (!isOpen) {
                                setIsOpen(true);
                            }
                        }}
                        onClick={(event) => {
                            event.stopPropagation();

                            if (!isOpen) {
                                setIsOpen(true);
                            }
                        }}
                        onFocus={() => {
                            if (!isOpen) {
                                setIsOpen(true);
                            }
                        }}
                        onKeyDown={handleKeyDown}
                        className={`w-full bg-transparent border-none outline-none ring-0 shadow-none
                            text-white focus:ring-0 p-0 m-0
                            ${!hasValue && !searchQuery
                                ? "text-transparent"
                                : ""
                            }`}
                        placeholder=" "
                        {...props}
                    />
                </div>

                {/* Clear search button */}
                {searchQuery && (
                    <button
                        type="button"
                        onClick={handleClearSearch}
                        className="absolute right-10 top-1/2 -translate-y-1/2 z-20
                            text-white/50 hover:text-crimson-500
                            transition-colors p-1"
                        aria-label="Clear search"
                    >
                        <X className="w-4 h-4" />
                    </button>
                )}

                {/* Dropdown arrow */}
                <div
                    className={`absolute right-3 top-1/2 -translate-y-1/2
                        pointer-events-none z-20 transition-transform duration-300
                        ${isOpen ? "rotate-180" : ""}`}
                >
                    <ChevronDown
                        className={`w-5 h-5 transition-colors duration-300
                            ${isOpen
                                ? "text-crimson-500"
                                : "text-white/50"
                            }`}
                    />
                </div>

                {/* Dropdown menu */}
                {isOpen && (
                    <div
                        id={`${id}-listbox`}
                        role="listbox"
                        className="absolute left-0 right-0 top-[calc(100%+12px)] z-[100] max-h-60 overflow-auto rounded-md border border-crimson-500/30 bg-[#170509] shadow-[0_12px_40px_rgba(0,0,0,0.65)]"
                    >
                        {filteredOptions.map((country) => {
                            const optionValue = `${country.name} - ${country.code}`;
                            const labelText = country.name;
                            const queryLower = searchQuery.toLowerCase();
                            const labelLower = labelText.toLowerCase();
                            const matchIndex = labelLower.indexOf(queryLower);

                            let displayLabel: React.ReactNode = labelText;

                            if (searchQuery && matchIndex !== -1) {
                                const before = labelText.slice(
                                    0,
                                    matchIndex
                                );
                                const match = labelText.slice(
                                    matchIndex,
                                    matchIndex + searchQuery.length
                                );
                                const after = labelText.slice(
                                    matchIndex + searchQuery.length
                                );

                                displayLabel = (
                                    <>
                                        {before}
                                        <span className="bg-crimson-500/30 text-crimson-400 font-semibold">
                                            {match}
                                        </span>
                                        {after}
                                    </>
                                );
                            }

                            return (
                                <div
                                    key={country.code}
                                    role="option"
                                    aria-selected={
                                        selectedValue === optionValue
                                    }
                                    onClick={() => handleSelect(country)}
                                    className={`px-3 py-2 cursor-pointer transition-colors
                                        flex items-center gap-2 text-sm
                                        ${selectedValue === optionValue
                                            ? "bg-crimson-500/20 text-crimson-500"
                                            : "text-white hover:bg-crimson-500/10"
                                        }`}
                                >
                                    <span className="whitespace-normal break-words">
                                        {displayLabel}
                                    </span>

                                    <span className="text-xs text-white/40">
                                        {country.code}
                                    </span>
                                </div>
                            );
                        })}

                        {searchQuery && filteredOptions.length === 0 && (
                            <div className="px-3 py-4 text-center text-white/50 text-sm">
                                No matches found for "{searchQuery}"
                            </div>
                        )}
                    </div>
                )}

                {/* Fieldset border */}
                <fieldset
                    aria-hidden="true"
                    className={`absolute inset-0 -top-2.5 border rounded-md
                        pointer-events-none transition-colors px-2
                        peer-focus:border-crimson-500 peer-focus:border-2
                        ${isOpen
                            ? "border-crimson-500 border-2"
                            : error
                                ? "border-crimson-500"
                                : "border-white/15"
                        }`}
                >
                    <legend
                        className={`block w-auto text-xs transition-all duration-300 whitespace-nowrap
                            ${hasValue || isOpen || searchQuery
                                ? "max-w-full px-1 h-0"
                                : "max-w-0 px-0 h-0 hidden"
                            }
                            ${isOpen
                                ? "max-w-full px-1 h-0 block"
                                : ""
                            }`}
                    >
                        <span className="opacity-0 text-xs">
                            {label}
                        </span>
                    </legend>
                </fieldset>

                {/* Floating label */}
                <label
                    htmlFor={id}
                    onClick={handleToggle}
                    className={`absolute transition-all duration-300 px-1
                        cursor-pointer whitespace-nowrap
                        ${hasValue || isOpen || searchQuery
                            ? "-top-[15px] left-2 text-xs text-crimson-500 bg-[#16031a]"
                            : "top-3 left-3 text-sm text-white/50 pointer-events-none"
                        }
                        ${error ? "text-crimson-500" : ""}`}
                >
                    {label}
                </label>

                {/* Error message */}
                {error && (
                    <p className="text-xs text-crimson-500 mt-2">
                        {error}
                    </p>
                )}
            </div>
        );
    }
);

FloatingLabelCountries.displayName = "FloatingLabelCountries";
