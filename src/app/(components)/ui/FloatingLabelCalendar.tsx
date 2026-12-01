
"use client";

import React, {
    useEffect,
    useId,
    useRef,
    useState,
} from "react";

interface FloatingLabelCalendarProps
    extends Omit<
        React.InputHTMLAttributes<HTMLInputElement>,
        "type" | "value" | "defaultValue" | "onChange"
    > {
    label: string;
    error?: string;
    endAdornment?: React.ReactNode;
    labelBackground?: string;
    value?: string;
    defaultValue?: string;
    onChange?: (
        event: React.ChangeEvent<HTMLInputElement>
    ) => void;
}

const MONTHS = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
];

const WEEKDAYS = [
    "Su",
    "Mo",
    "Tu",
    "We",
    "Th",
    "Fr",
    "Sa",
];

const pad = (num: number) =>
    String(num).padStart(2, "0");

const formatDate = (date: Date) =>
    `${date.getFullYear()}-${pad(
        date.getMonth() + 1
    )}-${pad(date.getDate())}`;

const displayDate = (date: string) => {
    if (!date) return "";

    const [year, month, day] = date.split("-");

    return `${day}-${month}-${year}`;
};

const parseDate = (value: string) => {
    if (!value) return null;

    const [year, month, day] = value
        .split("-")
        .map(Number);

    if (!year || !month || !day) return null;

    return new Date(year, month - 1, day);
};

const normalizeDate = (date: Date) =>
    new Date(
        date.getFullYear(),
        date.getMonth(),
        date.getDate()
    );

const isSameDate = (a: Date, b: Date) =>
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate();

const isBefore = (a: Date, b: Date) =>
    normalizeDate(a).getTime() <
    normalizeDate(b).getTime();

const isAfter = (a: Date, b: Date) =>
    normalizeDate(a).getTime() >
    normalizeDate(b).getTime();

export const FloatingLabelCalendar = React.forwardRef<
    HTMLInputElement,
    FloatingLabelCalendarProps
>(
    (
        {
            label,
            error,
            id,
            className,
            endAdornment,
            labelBackground = "#16031a",
            value,
            defaultValue = "",
            onChange,
            min,
            max,
            disabled,
            required,
            name,
            ...props
        },
        ref
    ) => {
        const generatedId = useId();

        const inputId =
            id || `floating-calendar-${generatedId}`;

        const containerRef =
            useRef<HTMLDivElement>(null);

        const [isOpen, setIsOpen] = useState(false);

        const [internalValue, setInternalValue] =
            useState(defaultValue);

        const [viewDate, setViewDate] = useState(() => {
            return (
                parseDate(value || defaultValue) ||
                new Date()
            );
        });

        // Controlled or uncontrolled value
        const selectedValue =
            value !== undefined ? value : internalValue;

        const selectedDate = parseDate(selectedValue);

        const minDate = parseDate(String(min || ""));
        const maxDate = parseDate(String(max || ""));

        const hasValue = Boolean(selectedValue);

        const today = new Date();

        /*
         * Generate available years.
         *
         * For DOB, max can be today's date and
         * the year range will be 1900 -> current year.
         */
        const currentYear = today.getFullYear();

        const startYear = minDate
            ? minDate.getFullYear()
            : 1900;

        const endYear = maxDate
            ? maxDate.getFullYear()
            : currentYear;

        const yearOptions = Array.from(
            {
                length: Math.max(
                    0,
                    endYear - startYear + 1
                ),
            },
            (_, index) => startYear + index
        ).reverse();

        // Close calendar when clicking outside
        useEffect(() => {
            const handleOutsideClick = (
                event: MouseEvent
            ) => {
                if (
                    containerRef.current &&
                    !containerRef.current.contains(
                        event.target as Node
                    )
                ) {
                    setIsOpen(false);
                }
            };

            document.addEventListener(
                "mousedown",
                handleOutsideClick
            );

            return () => {
                document.removeEventListener(
                    "mousedown",
                    handleOutsideClick
                );
            };
        }, []);

        // Update calendar view when selected value changes
        useEffect(() => {
            if (selectedDate) {
                setViewDate(selectedDate);
            }
        }, [selectedValue]);

        // Emit a date change event
        const emitChange = (newValue: string) => {
            if (value === undefined) {
                setInternalValue(newValue);
            }

            const syntheticEvent = {
                target: {
                    name,
                    id: inputId,
                    value: newValue,
                },
                currentTarget: {
                    name,
                    id: inputId,
                    value: newValue,
                },
            } as React.ChangeEvent<HTMLInputElement>;

            onChange?.(syntheticEvent);
        };

        // Select a date
        const selectDate = (date: Date) => {
            const formattedDate = formatDate(date);

            if (
                (minDate && isBefore(date, minDate)) ||
                (maxDate && isAfter(date, maxDate))
            ) {
                return;
            }

            emitChange(formattedDate);
            setIsOpen(false);
        };

        // Clear selected date
        const clearDate = () => {
            emitChange("");
            setIsOpen(false);
        };

        // Select today's date
        const goToToday = () => {
            if (
                (minDate && isBefore(today, minDate)) ||
                (maxDate && isAfter(today, maxDate))
            ) {
                return;
            }

            selectDate(today);
        };

        // Navigate between months
        const changeMonth = (amount: number) => {
            setViewDate(
                new Date(
                    viewDate.getFullYear(),
                    viewDate.getMonth() + amount,
                    1
                )
            );
        };

        // Change month directly
        const changeSelectedMonth = (
            month: number
        ) => {
            setViewDate(
                new Date(
                    viewDate.getFullYear(),
                    month,
                    1
                )
            );
        };

        // Change year directly
        const changeSelectedYear = (
            year: number
        ) => {
            setViewDate(
                new Date(
                    year,
                    viewDate.getMonth(),
                    1
                )
            );
        };

        // Generate calendar days
        const firstDay = new Date(
            viewDate.getFullYear(),
            viewDate.getMonth(),
            1
        ).getDay();

        const daysInMonth = new Date(
            viewDate.getFullYear(),
            viewDate.getMonth() + 1,
            0
        ).getDate();

        const previousMonthDays = new Date(
            viewDate.getFullYear(),
            viewDate.getMonth(),
            0
        ).getDate();

        const calendarDays: {
            date: Date;
            currentMonth: boolean;
        }[] = [];

        // Previous month's trailing days
        for (let i = firstDay - 1; i >= 0; i--) {
            calendarDays.push({
                date: new Date(
                    viewDate.getFullYear(),
                    viewDate.getMonth() - 1,
                    previousMonthDays - i
                ),
                currentMonth: false,
            });
        }

        // Current month's days
        for (let day = 1; day <= daysInMonth; day++) {
            calendarDays.push({
                date: new Date(
                    viewDate.getFullYear(),
                    viewDate.getMonth(),
                    day
                ),
                currentMonth: true,
            });
        }

        // Next month's leading days
        let nextDay = 1;

        while (calendarDays.length % 7 !== 0) {
            calendarDays.push({
                date: new Date(
                    viewDate.getFullYear(),
                    viewDate.getMonth() + 1,
                    nextDay++
                ),
                currentMonth: false,
            });
        }

        return (
            <div
                ref={containerRef}
                className="relative group w-full"
            >
                {/* ================= INPUT ================= */}

                <div className="relative">
                    <input
                        {...props}
                        ref={ref}
                        id={inputId}
                        name={name}
                        type="text"
                        value={displayDate(selectedValue)}
                        readOnly
                        required={required}
                        disabled={disabled}
                        placeholder="dd-mm-yyyy"
                        autoComplete="off"
                        onClick={() => {
                            if (!disabled) {
                                setIsOpen((prev) => !prev);
                            }
                        }}
                        onFocus={() => {
                            if (!disabled) {
                                setIsOpen(true);
                            }
                        }}
                        className={`
                            peer relative z-10 w-full
                            rounded-md bg-transparent
                            px-3 py-3 pr-12
                            text-white placeholder-transparent
                            outline-none ring-0 shadow-none
                            border-0!
                            cursor-pointer
                            disabled:cursor-not-allowed
                            disabled:opacity-50
                            ${className || ""}
                        `}
                    />

                    {/* Calendar Icon */}
                    {endAdornment || (
                        <button
                            type="button"
                            tabIndex={-1}
                            disabled={disabled}
                            onClick={() =>
                                setIsOpen((prev) => !prev)
                            }
                            className="
                                absolute right-3 top-1/2 z-20
                                -translate-y-1/2
                                text-white/50
                                hover:text-crimson-500
                                transition-colors
                            "
                            aria-label="Open calendar"
                        >
                            <svg
                                width="19"
                                height="19"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.8"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <rect
                                    x="3"
                                    y="4"
                                    width="18"
                                    height="18"
                                    rx="2"
                                />
                                <line
                                    x1="16"
                                    y1="2"
                                    x2="16"
                                    y2="6"
                                />
                                <line
                                    x1="8"
                                    y1="2"
                                    x2="8"
                                    y2="6"
                                />
                                <line
                                    x1="3"
                                    y1="10"
                                    x2="21"
                                    y2="10"
                                />
                            </svg>
                        </button>
                    )}
                </div>

                {/* ================= BORDER ================= */}

                <fieldset
                    aria-hidden="true"
                    className={`
                        pointer-events-none absolute
                        inset-0 -top-2.5
                        rounded-md border px-2
                        transition-colors
                        ${
                            error
                                ? "border-crimson-500"
                                : isOpen
                                ? "border-crimson-500 border-2"
                                : "border-white/15"
                        }
                    `}
                >
                    <legend
                        className={`
                            block w-auto whitespace-nowrap
                            text-xs
                            ${
                                hasValue || isOpen
                                    ? "max-w-full px-1 h-0"
                                    : "max-w-0 px-0 h-0 hidden"
                            }
                        `}
                    >
                        <span className="text-xs opacity-0">
                            {label}
                        </span>
                    </legend>
                </fieldset>

                {/* ================= FLOATING LABEL ================= */}

                <label
                    htmlFor={inputId}
                    className={`
                        pointer-events-none absolute
                        z-20 whitespace-nowrap px-1
                        transition-all duration-300
                        ${
                            hasValue || isOpen
                                ? "-top-[15px] left-2 text-xs"
                                : "top-3 left-3 text-sm"
                        }
                        ${
                            hasValue || isOpen
                                ? "text-crimson-500"
                                : "text-white/50"
                        }
                    `}
                    style={{
                        backgroundColor:
                            hasValue || isOpen
                                ? labelBackground
                                : "transparent",
                    }}
                >
                    {label}
                </label>

                {/* ================= CUSTOM CALENDAR ================= */}

                {isOpen && !disabled && (
                    <div
                        className="
                            absolute left-0
                            top-[calc(100%+12px)]
                            z-[100]
                            w-[320px]
                            max-w-[calc(100vw-32px)]
                            overflow-hidden rounded-md
                            border border-crimson-500/30
                            bg-[#170509]
                            shadow-[0_12px_40px_rgba(0,0,0,0.65)]
                        "
                    >
                        {/* ===== CALENDAR HEADER ===== */}

                        <div
                            className="
                                border-b border-crimson-500/20
                                px-4 py-4
                            "
                        >
                            <div
                                className="
                                    flex items-center
                                    justify-between gap-2
                                "
                            >
                                {/* Month & Year Selectors */}

                                <div className="flex items-center gap-2">
                                    {/* Month Dropdown */}

                                    <div className="relative">
                                        <select
                                            value={viewDate.getMonth()}
                                            onChange={(e) =>
                                                changeSelectedMonth(
                                                    Number(
                                                        e.target.value
                                                    )
                                                )
                                            }
                                            className="
                                                cursor-pointer
                                                appearance-none
                                                rounded border
                                                border-white/10
                                                bg-[#170509]
                                                py-2 pl-2 pr-6
                                                text-xs font-semibold
                                                text-white
                                                outline-none
                                                transition-colors
                                                hover:border-crimson-500
                                                focus:border-crimson-500
                                            "
                                            aria-label="Select month"
                                        >
                                            {MONTHS.map(
                                                (month, index) => (
                                                    <option
                                                        key={month}
                                                        value={index}
                                                        className="
                                                            bg-[#170509]
                                                            text-white
                                                        "
                                                    >
                                                        {month}
                                                    </option>
                                                )
                                            )}
                                        </select>

                                        <svg
                                            className="
                                                pointer-events-none
                                                absolute right-2
                                                top-1/2
                                                -translate-y-1/2
                                                text-crimson-500
                                            "
                                            width="12"
                                            height="12"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                        >
                                            <path d="m6 9 6 6 6-6" />
                                        </svg>
                                    </div>

                                    {/* Year Dropdown */}

                                    <div className="relative">
                                        <select
                                            value={viewDate.getFullYear()}
                                            onChange={(e) =>
                                                changeSelectedYear(
                                                    Number(
                                                        e.target.value
                                                    )
                                                )
                                            }
                                            className="
                                                cursor-pointer
                                                appearance-none
                                                rounded border
                                                border-white/10
                                                bg-[#170509]
                                                py-2 pl-2 pr-6
                                                text-xs font-semibold
                                                text-white
                                                outline-none
                                                transition-colors
                                                hover:border-crimson-500
                                                focus:border-crimson-500
                                            "
                                            aria-label="Select year"
                                        >
                                            {yearOptions.map(
                                                (year) => (
                                                    <option
                                                        key={year}
                                                        value={year}
                                                        className="
                                                            bg-[#170509]
                                                            text-white
                                                        "
                                                    >
                                                        {year}
                                                    </option>
                                                )
                                            )}
                                        </select>

                                        <svg
                                            className="
                                                pointer-events-none
                                                absolute right-2
                                                top-1/2
                                                -translate-y-1/2
                                                text-crimson-500
                                            "
                                            width="12"
                                            height="12"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                        >
                                            <path d="m6 9 6 6 6-6" />
                                        </svg>
                                    </div>
                                </div>

                                {/* Previous / Next Buttons */}

                                <div className="flex gap-1">
                                    <button
                                        type="button"
                                        onClick={() =>
                                            changeMonth(-1)
                                        }
                                        className="
                                            flex h-8 w-8
                                            items-center justify-center
                                            rounded border
                                            border-white/10
                                            text-white/60
                                            transition-all
                                            hover:border-crimson-500
                                            hover:text-crimson-500
                                        "
                                        aria-label="Previous month"
                                    >
                                        <svg
                                            width="16"
                                            height="16"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                        >
                                            <path d="m15 18-6-6 6-6" />
                                        </svg>
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() =>
                                            changeMonth(1)
                                        }
                                        className="
                                            flex h-8 w-8
                                            items-center justify-center
                                            rounded border
                                            border-white/10
                                            text-white/60
                                            transition-all
                                            hover:border-crimson-500
                                            hover:text-crimson-500
                                        "
                                        aria-label="Next month"
                                    >
                                        <svg
                                            width="16"
                                            height="16"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                        >
                                            <path d="m9 18 6-6-6-6" />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* ===== WEEKDAYS ===== */}

                        <div className="grid grid-cols-7 px-3 pt-3">
                            {WEEKDAYS.map((day) => (
                                <div
                                    key={day}
                                    className="
                                        flex h-8
                                        items-center justify-center
                                        text-[11px] font-medium
                                        uppercase tracking-wide
                                        text-white/35
                                    "
                                >
                                    {day}
                                </div>
                            ))}
                        </div>

                        {/* ===== CALENDAR DAYS ===== */}

                        <div className="grid grid-cols-7 gap-y-1 px-3 pb-4">
                            {calendarDays.map(
                                ({ date, currentMonth }, index) => {
                                    const dateValue =
                                        formatDate(date);

                                    const selected =
                                        selectedDate &&
                                        isSameDate(
                                            date,
                                            selectedDate
                                        );

                                    const isToday =
                                        isSameDate(date, today);

                                    const unavailable =
                                        (minDate &&
                                            isBefore(date, minDate)) ||
                                        (maxDate &&
                                            isAfter(date, maxDate));

                                    return (
                                        <button
                                            key={`${dateValue}-${index}`}
                                            type="button"
                                            disabled={Boolean(
                                                unavailable
                                            )}
                                            onClick={() =>
                                                selectDate(date)
                                            }
                                            className={`
                                                relative mx-auto
                                                flex h-8 w-8
                                                items-center justify-center
                                                rounded text-xs
                                                transition-all duration-150
                                                ${
                                                    selected
                                                        ? "bg-crimson-500 text-white shadow-[0_0_12px_rgba(231,41,64,0.45)]"
                                                        : currentMonth
                                                        ? "text-white/85 hover:bg-crimson-500/20 hover:text-crimson-400"
                                                        : "text-white/20"
                                                }
                                                ${
                                                    unavailable
                                                        ? "cursor-not-allowed opacity-25"
                                                        : ""
                                                }
                                                ${
                                                    isToday && !selected
                                                        ? "ring-1 ring-crimson-500/70"
                                                        : ""
                                                }
                                            `}
                                        >
                                            {date.getDate()}
                                        </button>
                                    );
                                }
                            )}
                        </div>

                        {/* ===== FOOTER ===== */}

                        <div
                            className="
                                flex items-center justify-between
                                border-t border-crimson-500/20
                                px-4 py-3
                            "
                        >
                            <button
                                type="button"
                                onClick={clearDate}
                                className="
                                    text-xs font-medium uppercase
                                    tracking-wider text-white/45
                                    transition-colors
                                    hover:text-white
                                "
                            >
                                Clear
                            </button>

                            <button
                                type="button"
                                onClick={goToToday}
                                disabled={Boolean(
                                    (minDate &&
                                        isBefore(today, minDate)) ||
                                    (maxDate &&
                                        isAfter(today, maxDate))
                                )}
                                className="
                                    text-xs font-semibold uppercase
                                    tracking-wider text-crimson-500
                                    transition-colors
                                    hover:text-crimson-400
                                    disabled:opacity-30
                                "
                            >
                                Today
                            </button>
                        </div>
                    </div>
                )}

                {/* ================= ERROR ================= */}

                {error && (
                    <p className="mt-2 text-xs text-crimson-500">
                        {error}
                    </p>
                )}
            </div>
        );
    }
);

FloatingLabelCalendar.displayName =
    "FloatingLabelCalendar";
