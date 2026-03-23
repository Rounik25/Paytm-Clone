import { TicketOption } from "../../utils/HomePage/BookTicketsData"
import { useState } from "react";
import { CityDropdown } from "./CityDropdown";
import { ChevronDown } from "lucide-react";

const cities = [
    { code: "DEL", name: "Delhi", airport: "Indira Gandhi Airport" },
    { code: "BOM", name: "Mumbai", airport: "Chhatrapati Shivaji Maharaj Airport" },
    { code: "BLR", name: "Bengaluru", airport: "Kempegowda Airport" },
    { code: "HYD", name: "Hyderabad", airport: "Rajiv Gandhi International Airport" },
];


export function BookTickets() {
    const [tripType, setTripType] = useState("oneway");
    const [fromCity, setFromCity] = useState("DEL");
    const [toCity, setToCity] = useState("BOM");
    const [openTo, setOpenTo] = useState(false);
    const [openFrom, setOpenFrom] = useState(false);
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
                <div className="flex h-15 border-b-1 w-full border-gray-300">
                    <div className="flex h-full w-98 pr-2">
                        <CityDropdown
                            open={openFrom}
                            setOpen={setOpenFrom}
                            label="From"
                            value={fromCity}
                            onChange={setFromCity}
                            options={cities}
                        />

                        <button
                            onClick={() => { }}
                            className="h-full flex items-end py-2 cursor-pointer"
                        >
                            <img
                                src="src/assets/HomePage/BookTicktes/swap.png"
                                alt="swap"
                                className="h-6 w-6 ml-1 mr-2"
                            />
                        </button>
                        <div className="border-r border-gray-300 mb-2">
                            <CityDropdown
                                open={openTo}
                                setOpen={setOpenTo}
                                label="To"
                                value={toCity}
                                onChange={setToCity}
                                options={cities}
                            />
                        </div>
                    </div>
                    <div className="flex flex w-90 h-full p-2 gap-4">
                        <div className="flex-col border-r border-gray-300">
                            <div className="h-4 w-40 text-gray-400 text-xs">Depart</div>
                            <div className="h-8 w-40 font-semibold">Fri, 27 Mar 26</div>
                        </div>
                        <div className="flex-col border-r border-gray-300">
                            <div className="h-4 w-40 text-gray-400 text-xs">Return</div>
                            <div className="h-8 w-40 text-cyan-500 font-semibold">Add Return</div>
                        </div>
                    </div>
                    <div className="flex flex-1 py-2 justify-between pr-5">
                        <div className="flex flex-col h-full w-40">
                            <div className="flex h-4 text-gray-400 text-xs w-40">Passenger & Class</div>
                            <div className="flex w-full overflow-hidden ">
                                <div className="flex w-35">
                                    1 Traveller, Economy
                                </div>
                                <div className="w-5">
                                    <ChevronDown />
                                </div>
                            </div>
                        </div>
                        <button className="flex h-full w-35 p-5 bg-cyan-500 text-white rounded-lg items-center justify-center">
                            <div>Search Flights</div>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}