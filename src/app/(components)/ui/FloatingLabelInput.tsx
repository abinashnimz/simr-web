// src/app/(components)/ui/FloatingLabelInput.tsx
import React from "react";

interface FloatingLabelInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label: string;
    error?: string;
    // Allow passing an icon or button (like password toggle) to be positioned absolutely
    endAdornment?: React.ReactNode;
}

export const FloatingLabelInput = React.forwardRef<HTMLInputElement, FloatingLabelInputProps>(
    ({ label, error, id, className, endAdornment, value, ...props }, ref) => {
        const [isAutofilled, setIsAutofilled] = React.useState(false);

        // Check for autofill on mount and when value changes
        React.useEffect(() => {
            const checkAutofill = () => {
                const input = document.getElementById(id || '');
                if (input) {
                    const autofilled = (input as HTMLInputElement).matches(':-webkit-autofill');
                    setIsAutofilled(autofilled);
                }
            };

            checkAutofill();
            // Check again after a short delay to catch browser autofill
            const timer = setTimeout(checkAutofill, 100);
            return () => clearTimeout(timer);
        }, [id, value]);

        // Determine if the input has a value to control the label state explicitly
        const hasValue = value !== "" && value !== undefined && value !== null;
        const shouldFloat = hasValue || isAutofilled;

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
                    id={id}
                    ref={ref}
                    value={value}
                    placeholder=" "
                    style={{
                        border: 'none',
                        outline: 'none',
                        boxShadow: 'none',
                    }}
                    className={`peer w-full bg-transparent rounded-md px-3 py-3 text-white placeholder-transparent 
                     focus:outline-none focus:ring-0 focus:border-0 z-10 relative
                     border-0! outline-none! ring-0! shadow-none!
                     ${className}`}
                    {...props}
                />
                <fieldset
                    aria-hidden="true"
                    className={`absolute inset-0 -top-2.5 border rounded-md pointer-events-none 
                     peer-focus:border-crimson-500 peer-focus:border-2 
                     transition-colors px-2
                     ${error ? "border-crimson-500" : "border-white/15"}`}
                >
                    <legend
                        className={`block w-auto text-xs transition-all duration-300 whitespace-nowrap
                       ${shouldFloat ? "max-w-full px-1 h-0" : "max-w-0 px-0 h-0 hidden"}
                       peer-focus:max-w-full peer-focus:px-1 peer-focus:h-0 peer-focus:block`}
                    >
                        <span className="opacity-0 text-xs">{label}</span>
                    </legend>
                </fieldset>
                <label
                    htmlFor={id}
                    className={`absolute transition-all duration-300 pointer-events-none px-1 whitespace-nowrap
                     ${shouldFloat ? "-top-[15px] left-2 text-xs text-crimson-500 bg-[#16031a]" : "top-3 left-3 text-sm text-white/50"}
                     peer-focus:-top-[15px] peer-focus:left-2 peer-focus:text-xs peer-focus:text-crimson-500 peer-focus:bg-[#16031a]
                     ${error ? "text-crimson-500" : ""}`}
                >
                    {label}
                </label>
                {endAdornment}
                {error && <p className="text-xs text-crimson-500 mt-2">{error}</p>}
            </div>
        );
    }
);

FloatingLabelInput.displayName = "FloatingLabelInput";
