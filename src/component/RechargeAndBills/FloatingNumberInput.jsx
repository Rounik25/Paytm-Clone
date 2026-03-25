import { CircleX } from "lucide-react";
import { useRef } from "react";

function cn(...classes) {
    return classes.filter(Boolean).join(" ");
}

export function FloatingNumberInput({
    id = "mobile-number",
    label = "Mobile Number",
    type = "tel",
    value,
    onChange,
    maxLength = 10,
    className = "",
}) {
    const hasValue = Boolean(value?.trim());
    const inputRef = useRef(null);

    const handleClear = () => {
        // Clear value
        onChange({ target: { value: "" } });

        // Remove focus
        inputRef.current?.blur();
    };

    return (
        <div className={cn("w-full", className)}>
            <div className="relative">
                <input
                    ref={inputRef}
                    id={id}
                    type={type}
                    inputMode="numeric"
                    value={value}
                    onChange={onChange}
                    maxLength={maxLength}
                    placeholder=" "
                    className="peer h-14 w-full border-b border-gray-400 text-lg font-semibold outline-none px-2 pt-5 pb-1 pr-10"
                    required
                />

                {/* Animated bottom border */}
                <span
                    className="
                        pointer-events-none absolute bottom-0 left-0 h-[3px] w-full bg-sky-400 scale-x-0 origin-center transition-transform duration-300 peer-focus:scale-x-100"
                />

                {/* Label */}
                <label
                    htmlFor={id}
                    className={cn(
                        "pointer-events-none absolute left-2 origin-left bg-white text-gray-400 transition-all duration-200",
                        "peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1 peer-placeholder-shown:px-0 peer-placeholder-shown:text-base",
                        "peer-focus:top-0 peer-focus:translate-y-0 peer-focus:text-xs",
                        hasValue ? "top-0 text-xs" : ""
                    )}
                >
                    {label}
                </label>


                {/* Clear (X) Button */}
                {hasValue && (
                    <button
                        type="button"
                        onClick={handleClear}
                        className="absolute right-2 top-8 -translate-y-1/2 text-gray-400 hover:text-gray-700"
                    >
                        <CircleX fill="#d1d5dc" color="white" />
                    </button>
                )}
            </div>
        </div>
    );
}