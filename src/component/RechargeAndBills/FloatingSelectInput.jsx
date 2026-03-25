import { useId, useRef } from "react";

function cn(...classes) {
    return classes.filter(Boolean).join(" ");
}

export function FloatingSelectInput({
    id,
    label = "Select Option",
    value = "",
    onChange,
    options = [],
    className = "",
    disabled = false,
}) {
    const generatedId = useId();
    const selectId = id || generatedId;
    const selectRef = useRef(null);

    const hasValue = value !== undefined && value !== null && String(value).trim() !== "";

    const handleClear = (e) => {
        e.preventDefault();
        e.stopPropagation();
        onChange?.({ target: { value: "" } });
        selectRef.current?.blur();
    };

    const handleChange = (e) => {
        onChange?.(e);
    };

    return (
        <div className={cn("w-full", className)}>
            <div className="relative">
                <select
                    ref={selectRef}
                    id={selectId}
                    value={value}
                    disabled={disabled}
                    onChange={handleChange}
                    className={cn(
                        "peer h-14 w-full appearance-none border-b border-gray-400 bg-transparent px-2 pt-5 pb-2 pr-16 text-md font-semibold outline-none",
                        "focus:border-transparent",
                        disabled && "cursor-not-allowed opacity-60"
                    )}
                >
                    <option value="" hidden></option>

                    {options.map((option) => (
                        <option key={option} value={option}>
                            {option}
                        </option>
                    ))}
                </select>

                <span
                    className={cn(
                        "pointer-events-none absolute bottom-0 left-0 h-[3px] w-full bg-sky-400 origin-center scale-x-0 transition-transform duration-300",
                        "peer-focus:scale-x-100"
                    )}
                />

                <label
                    htmlFor={selectId}
                    className={cn(
                        "pointer-events-none absolute left-2 origin-left bg-white text-gray-400 transition-all duration-200",
                        hasValue
                            ? "top-0 translate-y-0 text-xs"
                            : "top-1/2 -translate-y-1/2 text-base",
                        "peer-focus:top-0 peer-focus:translate-y-0 peer-focus:text-xs"
                    )}
                >
                    {label}
                </label>

                <div className="absolute right-2 top-1/2 flex -translate-y-1/2 items-center gap-2">
                    {hasValue && !disabled && (
                        <button
                            type="button"
                            onMouseDown={(e) => e.preventDefault()}
                            onClick={handleClear}
                            className="text-gray-400 transition hover:text-gray-700"
                            aria-label={`Clear ${label}`}
                        >
                            <div className="text-sky-400 font-semibold text-xs text-right leading-none whitespace-nowrap">
                                Change <br /> Operator
                            </div>
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}