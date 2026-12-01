// src/app/(components)/ui/FloatingLabelTextarea.tsx
import React from "react";

interface FloatingLabelTextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
    label: string;
    error?: string;
}

export const FloatingLabelTextarea = React.forwardRef<HTMLTextAreaElement, FloatingLabelTextareaProps>(
    ({ label, error, id, className, value, ...props }, ref) => {
        // Determine if the input has a value to control the label state explicitly
        const hasValue = value !== "" && value !== undefined && value !== null;

        // We don't usually need autofill detection for textareas, 
        // but if complex autofills happen, we might re-add that logic. 
        // For simple addresses, just value check is often enough or standard browser autofill.
        // Keeping it simple for now matching standard textarea behavior.
        const shouldFloat = hasValue;

        return (
            <div className="relative group">
                <textarea
                    id={id}
                    ref={ref}
                    value={value}
                    placeholder=" "
                    style={{
                        border: 'none',
                        outline: 'none',
                        boxShadow: 'none',
                        resize: 'none', // Prevent manual resize to break layout if needed, or allow it.
                    }}
                    className={`peer w-full bg-transparent rounded-md px-3 py-3 text-white placeholder-transparent 
                     focus:outline-none focus:ring-0 focus:border-0 z-10 relative
                     border-0! outline-none! ring-0! shadow-none!
                     min-h-[100px] align-top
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
                    className={`absolute transition-all duration-300 pointer-events-none px-1
                     ${shouldFloat ? "-top-[15px] left-2 text-xs text-crimson-500 bg-[#16031a]" : "top-3 left-3 text-sm text-white/50"}
                     peer-focus:-top-[15px] peer-focus:left-2 peer-focus:text-xs peer-focus:text-crimson-500 peer-focus:bg-[#16031a]
                     ${error ? "text-crimson-500" : ""}`}
                >
                    {label}
                </label>
                {error && <p className="text-xs text-crimson-500 mt-2">{error}</p>}
            </div>
        );
    }
);

FloatingLabelTextarea.displayName = "FloatingLabelTextarea";
