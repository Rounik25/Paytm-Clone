import React, { useMemo, useState } from "react";
import { ChevronRight } from "lucide-react";

/**
 * Data shape expected:
 *
 * const dropdownData = [
 *   // Single-item group -> renders only in the main dropdown
 *   [{ id: 1, name: 'Flight Tickets', link: '/flights' }],
 *
 *   // Multi-item group -> first item in main dropdown,
 *   // remaining items in nested dropdown on the right
 *   [
 *     { id: 2, name: 'Payments', link: '/payments' },
 *     { id: 3, name: 'Loans & Credit Cards', link: '/payments/loans-credit-cards' },
 *     { id: 4, name: 'Wealth', link: '/payments/wealth' },
 *   ],
 * ];
 */

function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

function normalizeGroups(groups = []) {
  return groups
    .filter((group) => Array.isArray(group) && group.length > 0)
    .map((group) => ({
      trigger: group[0],
      children: group.slice(1),
      hasNested: group.length > 1,
    }));
}

export default function NavDropdown({
  label,
  data = [],
  className = "",
  dropdownClassName = "",
  itemClassName = "",
  nestedClassName = "",
  dropdownWidthClass = "min-w-60",
  dimBackground = false,
  dimClassName = "bg-slate-950/20",
  overlayTopClass = "top-15",
  onNavigate,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeGroupId, setActiveGroupId] = useState(null);

  const groups = useMemo(() => normalizeGroups(data), [data]);

  const activeGroup = groups.find((group) => group.trigger.id === activeGroupId) || null;

  const handleNavigate = (link) => {
    if (!link) return;

    if (typeof onNavigate === "function") {
      onNavigate(link);
      return;
    }

    window.open(link, "_blank")
  };

  const handleMouseEnterDropdown = () => {
    if (!groups.length) return;
    setIsOpen(true);
  };

  const handleMouseLeaveDropdown = () => {
    setIsOpen(false);
    setActiveGroupId(null);
  };

  return (
    <div
      className={cn("relative flex", className)}
      onMouseEnter={handleMouseEnterDropdown}
      onMouseLeave={handleMouseLeaveDropdown}
    >
      {isOpen && dimBackground && (
        <div
          className={cn(
            "fixed inset-x-0 bottom-0 z-10 pointer-events-none",
            overlayTopClass,
            dimClassName
          )}
          aria-hidden="true"
        />
      )}
      <button
        type="button"
        className="inline-flex items-center gap-1 font-medium "
        aria-expanded={isOpen}
      >
        <span>{label}</span>
        <svg
          className="h-4 w-4"
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
            clipRule="evenodd"
          />
        </svg>
      </button>

      {isOpen && groups.length > 0 && (
        <>
          <div className="absolute left-1/2 top-full z-30 h-5 w-full -translate-x-1/2" aria-hidden="true" />

          <div className="absolute left-1/2 top-full z-40 -translate-x-1/2">
            <div className="h-0 w-0 border-l-[8px] border-r-[8px] border-b-[8px] border-l-transparent border-r-transparent border-b-white" />
          </div>

          <div
            className={cn(
              "absolute left-1/2 top-full z-30 mt-[8px] -translate-x-1/2 rounded-lg bg-white py-3 shadow-xl",
              dropdownWidthClass,
              dropdownClassName
            )}
          >
            <div className="relative">
              {groups.map((group) => {
                const isActive = activeGroupId === group.trigger.id;

                return (
                  <div
                    key={group.trigger.id}
                    onMouseEnter={() => {
                      if (group.hasNested) {
                        setActiveGroupId(group.trigger.id);
                      } else {
                        setActiveGroupId(null);
                      }
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => handleNavigate(group.trigger.link)}
                      className={cn(
                        "flex w-full items-center justify-between gap-4 px-5 py-3 text-left text-sm font-medium transition hover:bg-sky-50 hover:text-sky-600",
                        isActive && "bg-sky-50 text-sky-600",
                        itemClassName
                      )}
                    >
                      <span>{group.trigger.name}</span>
                      {group.hasNested && <ChevronRight className="h-5 w-5 shrink-0" />}
                    </button>
                  </div>
                );
              })}

              {activeGroup && activeGroup.hasNested && (
                <div
                  className={cn(
                    "absolute left-58 -top-3 min-h-[calc(100%+24px)] min-w-50 rounded-lg bg-white py-3 shadow-2xl",
                    nestedClassName
                  )}
                >
                  {activeGroup.children.map((child) => (
                    <button
                      key={child.id}
                      type="button"
                      onClick={() => handleNavigate(child.link)}
                      className="block w-full px-5 py-3 text-left text-sm font-medium transition hover:bg-sky-50 hover:text-sky-600"
                    >
                      {child.name}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

// Example usage:
// export function NavbarExample() {
//   const ticketBookingData = [
//     [{ id: 1, name: "Flight Tickets", link: "/flights" }],
//     [{ id: 2, name: "Train Tickets", link: "/trains" }],
//     [{ id: 3, name: "Bus Tickets", link: "/bus" }],
//   ];

//   const paymentsServicesData = [
//     [
//       { id: 10, name: "Payments", link: "/payments" },
//       { id: 11, name: "Loans & Credit cards", link: "/payments/loans-credit-cards" },
//       { id: 12, name: "Wealth", link: "/payments/wealth" },
//     ],
//     [{ id: 13, name: "Credit cards", link: "/credit-cards" }],
//     [{ id: 14, name: "Personal Loan", link: "/personal-loan" }],
//   ];

//   return (
//     <nav className="flex items-center gap-10 p-8">
//       <NavDropdown label="Ticket Booking" data={ticketBookingData} />
//       <NavDropdown label="Payments & Services" data={paymentsServicesData} />
//     </nav>
//   );
// }
