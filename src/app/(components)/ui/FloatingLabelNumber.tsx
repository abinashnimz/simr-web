// src/app/(components)/ui/FloatingLabelNumber.tsx

"use client";

import React from "react";

interface FloatingLabelNumberProps
    extends Omit<
        React.InputHTMLAttributes<HTMLInputElement>,
        "type" | "min" | "max"
    > {
    label: string;
    error?: string;
    validation?: string[];
    endAdornment?: React.ReactNode;
}

interface ValidationRules {
    minLength?: number;
    maxLength?: number;
}

export const FloatingLabelNumber = React.forwardRef<
    HTMLInputElement,
    FloatingLabelNumberProps
>(
    (
        {
            label,
            error,
            id,
            className,
            endAdornment,
            value = "",
            validation = [],
            onChange,
            onPaste,
            ...props
        },
        ref
    ) => {
        const [isAutofilled, setIsAutofilled] = React.useState(false);
        const [internalError, setInternalError] = React.useState("");

        /**
         * Parse validation rules:
         * ["min-15", "max-20"]
         */
        const validationRules = React.useMemo<ValidationRules>(() => {
            const rules: ValidationRules = {};

            validation.forEach((rule) => {
                const match = /^(\w+)-(\d+)$/.exec(rule.trim());

                if (!match) return;

                const [, type, ruleValue] = match;
                const parsedValue = Number(ruleValue);

                if (type === "min") {
                    rules.minLength = parsedValue;
                }

                if (type === "max") {
                    rules.maxLength = parsedValue;
                }
            });

            return rules;
        }, [validation]);

        /**
         * Validate the input:
         * - Only numeric values allowed
         * - Minimum digit length
         * - Maximum digit length
         */
        const validateValue = React.useCallback(
            (inputValue: string): string => {
                if (inputValue.length === 0) {
                    return "";
                }

                // Reject non-numeric characters
                if (!/^\d+$/.test(inputValue)) {
                    return "Only numeric values allowed";
                }

                const { minLength, maxLength } = validationRules;

                if (
                    minLength !== undefined &&
                    inputValue.length < minLength
                ) {
                    return `Minimum ${minLength} digits required`;
                }

                if (
                    maxLength !== undefined &&
                    inputValue.length > maxLength
                ) {
                    return `Maximum ${maxLength} digits allowed`;
                }

                return "";
            },
            [validationRules]
        );

        /**
         * Send a new value to the parent.
         */
        const emitChange = (nextValue: string) => {
            const syntheticEvent = {
                target: {
                    value: nextValue,
                    name: props.name || "",
                    id: id || "",
                },
                currentTarget: {
                    value: nextValue,
                    name: props.name || "",
                    id: id || "",
                },
            } as React.ChangeEvent<HTMLInputElement>;

            onChange?.(syntheticEvent);
        };

        /**
         * Handle typing and editing.
         */
        const handleChange = (
            event: React.ChangeEvent<HTMLInputElement>
        ) => {
            const inputValue = event.target.value;
            const { maxLength } = validationRules;

            // Keep only the first maxLength characters when a maximum exists.
            const limitedValue =
                maxLength !== undefined
                    ? inputValue.slice(0, maxLength)
                    : inputValue;

            setInternalError(validateValue(limitedValue));

            emitChange(limitedValue);
        };

        /**
         * Handle pasted values.
         */
        const handlePaste = (
            event: React.ClipboardEvent<HTMLInputElement>
        ) => {
            event.preventDefault();

            const pastedValue = event.clipboardData.getData("text");
            const input = event.currentTarget;

            const currentValue = String(value ?? "");

            const selectionStart = input.selectionStart ?? currentValue.length;
            const selectionEnd = input.selectionEnd ?? currentValue.length;

            const nextValue =
                currentValue.slice(0, selectionStart) +
                pastedValue +
                currentValue.slice(selectionEnd);

            const { maxLength } = validationRules;

            const limitedValue =
                maxLength !== undefined
                    ? nextValue.slice(0, maxLength)
                    : nextValue;

            setInternalError(validateValue(limitedValue));

            emitChange(limitedValue);

            onPaste?.(event);
        };

        /**
         * Validate externally updated values.
         */
        React.useEffect(() => {
            setInternalError(validateValue(String(value ?? "")));
        }, [value, validateValue]);

        /**
         * Check browser autofill.
         */
        React.useEffect(() => {
            const checkAutofill = () => {
                if (!id) return;

                const input = document.getElementById(id);

                if (input) {
                    setIsAutofilled(
                        input.matches(":-webkit-autofill")
                    );
                }
            };

            checkAutofill();

            const timer = window.setTimeout(checkAutofill, 100);

            return () => window.clearTimeout(timer);
        }, [id, value]);

        const hasValue =
            value !== "" &&
            value !== undefined &&
            value !== null;

        const shouldFloat = hasValue || isAutofilled;

        const displayedError = error || internalError;

        return (
            <div className="relative group">
                <style jsx>{`
                    input:-webkit-autofill,
                    input:-webkit-autofill:hover,
                    input:-webkit-autofill:focus,
                    input:-webkit-autofill:active {
                        -webkit-background-clip: text;
                        -webkit-text-fill-color: white;
                        transition: background-color 5000s ease-in-out 0s;
                        box-shadow: inset 0 0 20px 20px transparent;
                        background-color: transparent !important;
                    }
                `}</style>

                <input
                    {...props}
                    id={id}
                    ref={ref}
                    type="text"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    value={value}
                    placeholder=" "
                    onChange={handleChange}
                    onPaste={handlePaste}
                    aria-invalid={Boolean(displayedError)}
                    style={{
                        border: "none",
                        outline: "none",
                        boxShadow: "none",
                    }}
                    className={`peer relative z-10 w-full rounded-md
                        bg-transparent px-3 py-3 text-white
                        placeholder-transparent focus:border-0
                        focus:outline-none focus:ring-0
                        border-0! outline-none! ring-0! shadow-none!
                        ${className || ""}`}
                />

                <fieldset
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0
                        -top-2.5 rounded-md border px-2
                        transition-colors
                        peer-focus:border-2 peer-focus:border-crimson-500
                        ${
                            displayedError
                                ? "border-crimson-500"
                                : "border-white/15"
                        }`}
                >
                    <legend
                        className={`block h-0 w-auto whitespace-nowrap
                            text-xs transition-all duration-300
                            ${
                                shouldFloat
                                    ? "max-w-full px-1"
                                    : "hidden max-w-0 px-0"
                            }
                            peer-focus:block peer-focus:h-0
                            peer-focus:max-w-full peer-focus:px-1`}
                    >
                        <span className="text-xs opacity-0">
                            {label}
                        </span>
                    </legend>
                </fieldset>

                <label
                    htmlFor={id}
                    className={`pointer-events-none absolute
                        left-2 px-1 whitespace-nowrap
                        transition-all duration-300
                        ${
                            shouldFloat
                                ? "-top-[15px] bg-[#16031a] text-xs text-crimson-500"
                                : "top-3 left-3 text-sm text-white/50"
                        }
                        peer-focus:-top-[15px] peer-focus:left-2
                        peer-focus:bg-[#16031a]
                        peer-focus:text-xs
                        peer-focus:text-crimson-500
                        ${
                            displayedError
                                ? "text-crimson-500"
                                : ""
                        }`}
                >
                    {label}
                </label>

                {endAdornment}

                {displayedError && (
                    <p className="mt-2 text-xs text-crimson-500">
                        {displayedError}
                    </p>
                )}
            </div>
        );
    }
);

FloatingLabelNumber.displayName = "FloatingLabelNumber";
