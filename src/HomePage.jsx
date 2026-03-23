import { BookTickets } from "./component/HomePage/BookTIckets";
import { Products } from "./component/HomePage/Products";
import { Recharge } from "./component/HomePage/Recharge";
import { StaticCards } from "./component/HomePage/StaticCards";

export function HomePage(){
    return(
        <div className="flex flex-col gap-7 custom-scrollbar">
            <div className="flex h-60 justify-center gap-5">
                <div className="flex flex-col h-full w-215 bg-white p-4 rounded-2xl">
                    <div className="text-lg font-semibold">Recharges & Bill Payments</div>
                    <div className="flex flex-1 min-h-0 min-w-0 justify-center">
                        <Products />
                    </div>
                </div>
                <div className="flex h-full w-75 bg-white transform transition duration-200 rounded-2xl hover:scale-103">
                    <img src="src\assets\HomePage\HomeTopRight.avif" alt="GetStatement" className="h-full w-full cursor-pointer"/>
                </div>
            </div>

            <div className="flex h-16 justify-center">
                <div className="flex h-full w-full justify-center">
                    <Recharge />
                </div>
            </div>

            <div className="flex h-31 justify-center">
                <StaticCards />
            </div>

            <div className="flex h-77 justify-center">
                <BookTickets />
            </div>
        </div>
    )
}