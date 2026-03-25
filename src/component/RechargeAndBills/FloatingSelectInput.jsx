import { ChevronDown, CircleX } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

export function FloatingSelectInput({
  id = "floating-select",
  label = "Select Option",
  value = "",
  onChange,
  options = [],
  className = "",
}) {
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef(null);
  const inputRef = useRef(null);

  const normalizedOptions = useMemo(
    () =>
      options.map((option) =>
        typeof option === "string"
          ? { label: option, value: option }
          : option
      ),
    [options]
  );

  const selectedOption = normalizedOptions.find(
    (option) => String(option.value) === String(value)
  );

  const displayValue = selectedOption?.label ?? "";
  const hasValue = Boolean(displayValue.trim());

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (!wrapperRef.current?.contains(event.target)) {
        setIsOpen(false);
        inputRef.current?.blur();
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    return () =>
      document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const emitChange = (nextValue) => {
    onChange?.({
      target: {
        id,
        name: id,
        value: nextValue,
      },
    });
  };

  const openDropdown = () => {
    inputRef.current?.focus();
    setIsOpen(true);
  };

  const toggleDropdown = (event) => {
    event.preventDefault();
    event.stopPropagation();
    inputRef.current?.focus();
    setIsOpen((prev) => !prev);
  };

  const handleSelect = (optionValue) => {
    emitChange(optionValue);
    setIsOpen(false);
    inputRef.current?.blur();
  };

  const handleClear = (event) => {
    event.preventDefault();
    event.stopPropagation();
    emitChange("");
    setIsOpen(false);
    inputRef.current?.blur();
  };

  const handleKeyDown = (event) => {
    if (
      event.key === "Enter" ||
      event.key === " " ||
      event.key === "ArrowDown"
    ) {
      event.preventDefault();
      setIsOpen(true);
    }

    if (event.key === "Escape" || event.key === "Tab") {
      setIsOpen(false);
    }
  };

  return (
    <div className={cn("w-full", className)}>
      <div ref={wrapperRef} className="relative">
        <input
          ref={inputRef}
          id={id}
          type="text"
          value={displayValue}
          readOnly
          placeholder=" "
          onClick={openDropdown}
          onKeyDown={handleKeyDown}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          className="peer h-14 w-full cursor-pointer border-b border-gray-400 bg-white text-lg font-semibold outline-none px-2 pt-5 pb-1 pr-16"
          required
        />

        <span
          className={cn(
            "pointer-events-none absolute bottom-0 left-0 h-[3px] w-full bg-sky-400 origin-center transition-transform duration-300",
            isOpen ? "scale-x-100" : "scale-x-0 peer-focus:scale-x-100"
          )}
        />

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

        {hasValue && (
          <button
            type="button"
            onClick={handleClear}
            className="absolute right-9 top-8 -translate-y-1/2 text-gray-400 hover:text-gray-700"
            aria-label={`Clear ${label}`}
          >
            <CircleX fill="#d1d5dc" color="white" />
          </button>
        )}

        <button
          type="button"
          onClick={toggleDropdown}
          className="absolute right-2 top-8 -translate-y-1/2 text-gray-400 hover:text-gray-700"
          aria-label={`Toggle ${label} options`}
        >
          <ChevronDown
            className={cn(
              "h-5 w-5 transition-transform duration-200",
              isOpen ? "rotate-180" : ""
            )}
          />
        </button>

        {isOpen && (
          <div className="absolute left-0 top-full z-20 mt-1 w-full overflow-hidden rounded-md border border-gray-200 bg-white shadow-lg">
            <ul role="listbox" className="max-h-60 overflow-auto py-1">
              {normalizedOptions.map((option) => {
                const isSelected =
                  String(option.value) === String(value);

                return (
                  <li
                    key={option.value}
                    role="option"
                    aria-selected={isSelected}
                  >
                    <button
                      type="button"
                      onClick={() => handleSelect(option.value)}
                      className={cn(
                        "w-full px-3 py-2 text-left text-sm transition-colors",
                        isSelected
                          ? "bg-sky-50 font-medium text-sky-600"
                          : "hover:bg-gray-50"
                      )}
                    >
                      {option.label}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}