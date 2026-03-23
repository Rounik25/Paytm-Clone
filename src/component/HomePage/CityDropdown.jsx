import { MapPin } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

export function CityDropdown({ label, value, onChange, options, open, setOpen }) {
    const [query, setQuery] = useState("");
    const dropdownRef = useRef(null);
    const inputRef = useRef(null);

    const selectedCity = options.find((city) => city.code === value);
    const placeholder = label === "From" ? "Source" : "Destination";

    const filteredOptions = useMemo(() => {
        const search = query.trim().toLowerCase();

        if (!search) return options;

        return options.filter((city) =>
            city.name.toLowerCase().includes(search) ||
            city.code.toLowerCase().includes(search) ||
            city.airport.toLowerCase().includes(search)
        );
    }, [query, options]);

    useEffect(() => {
        function handleClickOutside(event) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setOpen(false);
                setQuery("");
            }
        }

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [setOpen]);

    useEffect(() => {
        if (open && inputRef.current) {
            inputRef.current.focus();
        }
    }, [open]);

    return (
        <div ref={dropdownRef} className="relative h-full w-44">
            <div
                className={`relative ${open ? "z-50  w-95" : ""} p-2 overflow-hidden bg-white transition-all duration-200 ${
                    open
                        ? "rounded-xl border border-cyan-400 shadow-xl"
                        : "w-44 border-none shadow-none"
                }`}
            >
                <button
                    type="button"
                    onClick={() => {
                        setOpen((prev) => !prev);
                        setQuery("");
                    }}
                    className={`flex w-full flex-col items-start text-left cursor-pointer ${
                        open ? "px-0 pt-0 pb-0" : "px-0 pt-0 pb-0"
                    }`}
                >
                    <div className="h-4 text-xs text-gray-400">{label}</div>

                    {!open ? (
                        <div className="h-6 font-semibold">
                            {selectedCity ? `${selectedCity.name} (${selectedCity.code})` : placeholder}
                        </div>
                    ) : (
                        <input
                            ref={inputRef}
                            type="text"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder={placeholder}
                            className="h-8 w-full bg-transparent text-lg font-semibold outline-none placeholder:text-gray-400"
                            onClick={(e) => e.stopPropagation()}
                        />
                    )}
                </button>

                {open && (
                    <>
                        <div className="border-t border-gray-200 bg-gray-100 px-6 py-3 font-semibold">
                            Popular Cities
                        </div>

                        <div className="max-h-80 overflow-y-auto">
                            {filteredOptions.length > 0 ? (
                                filteredOptions.map((city) => (
                                    <button
                                        key={city.code}
                                        type="button"
                                        onClick={() => {
                                            onChange(city.code);
                                            setOpen(false);
                                            setQuery("");
                                        }}
                                        className="flex w-full items-center text-sm justify-between p-2 text-left transition-colors duration-200"
                                    >
                                        <div className="flex items-start gap-4">
                                            <div className="mt-1 "><MapPin /></div>
                                            <div className="flex flex-col">
                                                <div className="font-semibold text-black">{city.name}</div>
                                                <div className="text-sm text-gray-500">{city.airport}</div>
                                            </div>
                                        </div>

                                        <div className="text-gray-500">{city.code}</div>
                                    </button>
                                ))
                            ) : (
                                <div className="px-6 py-6 text-sm text-gray-500">
                                    No cities found.
                                </div>
                            )}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}