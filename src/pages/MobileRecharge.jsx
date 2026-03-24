import { navigationData } from "../utils/Pages/MobileRecharge/navigationData"
import { Link } from "react-router-dom"

export function MobileRecharge() {
    return (
        <div className="flex flex-col w-full pb-5">
            <div className="flex flex-col h-50 bg-[#0C2A72] px-20">
                <div className="h-1/2 flex justify-center">
                    <div className="w-345 flex">
                        {navigationData.map(data => {
                            return (
                                <Link key={data.id} to={data.link} className="flex flex-1 flex-col items-center pt-10 h-23 w-25 text-white text-xs gap-3 cursor-pointer">
                                    <div className="hover:scale-105"><img src={data.icon} alt={data.name} className="h-6" /></div>
                                    <div className="text-center">{data.name}</div>
                                </Link>
                            )
                        })}
                    </div>
                </div>
            </div>
        </div>
    )
}