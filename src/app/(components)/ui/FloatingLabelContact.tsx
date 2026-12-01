// src/app/(components)/ui/FloatingLabelContact.tsx
import React from "react";

interface FloatingLabelContactProps
    extends Omit<
        React.InputHTMLAttributes<HTMLInputElement>,
        "onChange" | "value"
    > {
    label: string;
    error?: string;
    value?: string;
    onChange?: (value: string) => void;
    endAdornment?: React.ReactNode;
}

export const FloatingLabelContact = React.forwardRef<
    HTMLInputElement,
    FloatingLabelContactProps
>(
    (
        {
            label,
            error,
            id,
            className,
            endAdornment,
            value = "",
            onChange,
            ...props
        },
        ref
    ) => {
        const [isAutofilled, setIsAutofilled] =
            React.useState(false);

        const PREFIX = "+971 ";

        /**
         * Normalize the phone number.
         * Always preserve +971 and the space after it.
         */
        const formattedValue = React.useMemo(() => {
            if (!value || value.trim() === "") {
                return PREFIX;
            }

            // Remove the existing country code and all non-digits
            let phoneNumber = value
                .replace(/^\+?971\s*/, "")
                .replace(/\D/g, "");

            return `${PREFIX}${phoneNumber}`;
        }, [value]);

        /**
         * Check for browser autofill
         */
        React.useEffect(() => {
            const checkAutofill = () => {
                const input = document.getElementById(id || "");

                if (input) {
                    const autofilled = (
                        input as HTMLInputElement
                    ).matches(":-webkit-autofill");

                    setIsAutofilled(autofilled);
                }
            };

            checkAutofill();

            const timer = setTimeout(checkAutofill, 100);

            return () => clearTimeout(timer);
        }, [id, value]);

        /**
         * Keep the label floating because the prefix
         * is always displayed inside the input.
         */
        const shouldFloat = true || isAutofilled;

        /**
         * Handle input changes
         */
        const handleChange = (
            event: React.ChangeEvent<HTMLInputElement>
        ) => {
            const inputValue = event.target.value;

            // Remove the country code and keep digits only
            const phoneNumber = inputValue
                .replace(/^\+?971\s*/, "")
                .replace(/\D/g, "");

            // Always preserve +971 and the space
            const finalValue = `${PREFIX}${phoneNumber}`;

            onChange?.(finalValue);
        };

        /**
         * Prevent deletion of the +971 prefix
         */
        const handleKeyDown = (
            event: React.KeyboardEvent<HTMLInputElement>
        ) => {
            const input = event.currentTarget;
            const selectionStart = input.selectionStart ?? 0;
            const selectionEnd = input.selectionEnd ?? 0;

            // Prevent deleting the prefix
            if (
                (event.key === "Backspace" && selectionStart <= 5) ||
                (event.key === "Delete" && selectionStart < 5) ||
                (event.key === "Backspace" &&
                    selectionStart < 5 &&
                    selectionEnd > 0)
            ) {
                event.preventDefault();
            }

            // Prevent selecting and deleting the prefix
            if (
                event.key === "Backspace" &&
                selectionStart === 0 &&
                selectionEnd > 0
            ) {
                event.preventDefault();
            }
        };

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
                    type="tel"
                    inputMode="numeric"
                    value={formattedValue}
                    placeholder=" "
                    onChange={handleChange}
                    onKeyDown={handleKeyDown}
                    style={{
                        border: "none",
                        outline: "none",
                        boxShadow: "none",
                    }}
                    className={`peer w-full bg-transparent rounded-md px-3 py-3 text-white placeholder-transparent
                        focus:outline-none focus:ring-0 focus:border-0 z-10 relative
                        border-0! outline-none! ring-0! shadow-none!
                        ${className || ""}`}
                />

                <fieldset
                    aria-hidden="true"
                    className={`absolute inset-0 -top-2.5 border rounded-md pointer-events-none
                        peer-focus:border-crimson-500 peer-focus:border-2
                        transition-colors px-2
                        ${
                            error
                                ? "border-crimson-500"
                                : "border-white/15"
                        }`}
                >
                    <legend
                        className={`block w-auto text-xs transition-all duration-300 whitespace-nowrap
                            ${
                                shouldFloat
                                    ? "max-w-full px-1 h-0"
                                    : "max-w-0 px-0 h-0 hidden"
                            }
                            peer-focus:max-w-full peer-focus:px-1 peer-focus:h-0 peer-focus:block`}
                    >
                        <span className="opacity-0 text-xs">
                            {label}
                        </span>
                    </legend>
                </fieldset>

                <label
                    htmlFor={id}
                    className={`absolute transition-all duration-300 pointer-events-none px-1 whitespace-nowrap
                        ${
                            shouldFloat
                                ? "-top-[15px] left-2 text-xs text-crimson-500 bg-[#16031a]"
                                : "top-3 left-3 text-sm text-white/50"
                        }
                        peer-focus:-top-[15px] peer-focus:left-2 peer-focus:text-xs
                        peer-focus:text-crimson-500 peer-focus:bg-[#16031a]
                        ${error ? "text-crimson-500" : ""}`}
                >
                    {label}
                </label>

                {endAdornment}

                {error && (
                    <p className="text-xs text-crimson-500 mt-2">
                        {error}
                    </p>
                )}
            </div>
        );
    }
);

FloatingLabelContact.displayName = "FloatingLabelContact";
