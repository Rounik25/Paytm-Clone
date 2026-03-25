import { Link, Outlet } from "react-router-dom";
import { navigationData } from "../utils/Pages/MobileRecharge/navigationData";
import more from "../assets/Pages/MobileRecharge/more.svg"

const moreData = {
        id: 12,
        name: "More",
        icon: more,
    }

export function RechargeAndBills(){
    return (
    <div className="flex flex-col w-full pb-5">
      <div className="flex flex-col h-50 bg-[#0C2A72] px-20">
        <div className="h-1/2 flex justify-center">
          <div className="w-345 flex">
            {navigationData.map((data) => (
              <Link
                key={data.id}
                to={data.link}
                className="flex flex-1 flex-col items-center pt-10 h-23 w-25 text-white text-xs gap-3 cursor-pointer"
              >
                <div className="hover:scale-105">
                  <img src={data.icon} alt={data.name} className="h-6" />
                </div>
                <div className="text-center">{data.name}</div>
              </Link>
            ))}
            <button
                key={moreData.id}
                className="flex flex-1 flex-col items-center pt-10 h-23 w-25 text-white text-xs gap-3 cursor-pointer"
              >
                <div className="hover:scale-110">
                  <img src={moreData.icon} alt={moreData.name} className="h-6" />
                </div>
                <div className="text-center">{moreData.name}</div>
              </button>
          </div>
        </div>
        <div className="h-1/2"></div>
      </div>

      <div className="w-full">
        <Outlet />
      </div>
    </div>
  );
}