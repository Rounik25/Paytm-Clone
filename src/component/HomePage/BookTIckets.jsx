import { TicketOption } from "../../utils/HomePage/BookTicketsData"
import { useState } from "react";

export function BookTickets() {
    const [tripType, setTripType] = useState("oneway");
    return (
        <div className="flex flex-col h-full w-295 bg-white rounded-xl p-5 justify-between">
            <div className="relative flex h-17 w-full justify-between">
                <div className="flex h-full gap-5">
                    {TicketOption.map(opt => {
                        return (
                            <button key={opt.id} className="flex flex-col h-14 w-18 items-center cursor-pointer">
                                <div className="flex">
                                    <img src={opt.icon} alt={opt.name} className="w-10 h-10" />
                                </div>
                                <div className="flex h-4 w-18 text-xs font-semibold justify-center">{opt.name}</div>

                                {opt.name === "Flights" && (
                                    <div className="absolute bottom-0 w-15 h-1 bg-cyan-500 rounded-full"></div>
                                )}

                            </button>
                        )
                    })}
                </div>
                <div className="flex h-full items-end">
                    <img src="src\assets\HomePage\BookTicktes\PaytmTravel.svg" alt="PaytmTravel" className="w-35 h-5" />
                </div>
            </div>
            <div className="flex flex-col h-48 pt-5 pl-5 pb-4 border-1 rounded-xl mt-2 border-gray-300">
                <div className="flex gap-6 items-center rounded-md w-fit">

                    {/* One Way */}
                    <label className="flex items-center gap-2 cursor-pointer">
                        <input
                            type="radio"
                            name="tripType"
                            value="oneway"
                            checked={tripType === "oneway"}
                            onChange={(e) => setTripType(e.target.value)}
                            className="appearance-none w-4 h-4 rounded-full border-2 border-gray-400 flex items-center justify-center 
                     hover:border-cyan-500
                     checked:border-cyan-500
                     checked:before:content-[''] checked:before:w-2 checked:before:h-2 
                     checked:before:bg-cyan-500 checked:before:rounded-full
                     transition-all duration-200 ease-in-out"
                        />
                        <span className="text-sm font-medium">One Way</span>
                    </label>

                    {/* Round Trip */}
                    <label className="flex items-center gap-2 cursor-pointer">
                        <input
                            type="radio"
                            name="tripType"
                            value="roundtrip"
                            checked={tripType === "roundtrip"}
                            onChange={(e) => setTripType(e.target.value)}
                            className="appearance-none w-4 h-4 rounded-full border-2 border-gray-400 flex items-center justify-center 
                     hover:border-cyan-500
                     checked:border-cyan-500
                     checked:before:content-[''] checked:before:w-2 checked:before:h-2 
                     checked:before:bg-cyan-500 checked:before:rounded-full
                     transition-all duration-200 ease-in-out"
                        />
                        <span className="text-sm font-medium">Round Trip</span>
                    </label>

                </div>
                <div className="flex h-15 pb-3 border-b-1 w-full border-gray-300">
                    <div className="flex h-full w-98 pr-2">
                        <div className="flex flex-col h-full w-44 justify-end">
                            <div className="flex h-4 text-xs text-gray-400">From</div>
                            <div className="flex h-6 font-semibold"></div>
                        </div>
                        <div>
                            <img src="src\assets\HomePage\BookTicktes\swap.png" alt="swap" className="h-4 w-4"/>
                        </div>
                        <div className="flex flex-col h-full w-44 justify-end">
                            <div className="flex h-4 text-xs text-gray-400">To</div>
                            <div className="flex h-6 font-semibold"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}