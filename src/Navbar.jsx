import { NavLink } from "react-router-dom"
import NavDropdown from "./component/Navbar/Dropdown";

const data = [
  [{ id: 1, name: "Flight Tickets", link: "/flights" }],
  [
    { id: 2, name: "Payments", link: "/payments" },
    { id: 3, name: "Loans & Credit cards", link: "/payments/loans-credit-cards" },
    { id: 4, name: "Wealth", link: "/payments/wealth" },
  ],
];

export function Navbar(){
    return(
        <div className="flex h-full w-300 items-center justify-between">
            <div className="flex justify-center items-center h-full pr-5">
                <img src="src\assets\PaytmLogo.svg" alt="Navbar logo" className="cursor-pointer" />
            </div>
            <nav className="flex sm:gap-5 text-sm flex-1 justify-evenly">
                <NavDropdown label="Ticket Booking" data={data} />
                <NavDropdown label="Ticket Booking" data={data} />
                <NavDropdown label="Ticket Booking" data={data} />
                <NavDropdown label="Ticket Booking" data={data} />
                <NavDropdown label="Ticket Booking" data={data} />
                {/* <NavLink to="/" className="flex min-h-0 h-15 max-w-45 min-w-0 font-semibold item-center justify-center py-3">
                    <div className="h-full flex flex-wrap items-center ">
                        Recharge & Bills
                    </div>
                    <div className="flex h-full items-center p-1">
                        <img src="src\assets\down.svg" alt=" down" className="h-5" />
                    </div>
                </NavLink>
                
                <NavLink to="/" className="flex min-h-0 h-15 max-w-45 min-w-0 font-semibold item-center justify-center py-3">
                    <div className="h-full flex flex-wrap items-center ">
                        Ticket Booking
                    </div>
                    <div className="flex h-full items-center p-1">
                        <img src="src\assets\down.svg" alt=" down" className="h-5" />
                    </div>
                </NavLink>
                <NavLink to="/" className="flex min-h-0 h-15 max-w-45 min-w-0 font-semibold item-center justify-center py-3">
                    <div className="h-full flex flex-wrap items-center ">
                        Payments & Services
                    </div>
                    <div className="flex h-full items-center p-1">
                        <img src="src\assets\down.svg" alt=" down" className="h-5" />
                    </div>
                </NavLink>
                <NavLink to="/" className="flex min-h-0 h-15 max-w-45 min-w-0 font-semibold item-center justify-center py-3">
                    <div className="h-full flex flex-wrap items-center ">
                        Paytm for Business
                    </div>
                    <div className="flex h-full items-center p-1">
                        <img src="src\assets\down.svg" alt=" down" className="h-5" />
                    </div>
                </NavLink>
                <NavLink to="/" className="flex min-h-0 h-15 max-w-45 min-w-0 font-semibold item-center justify-center py-3">
                    <div className="h-full flex flex-wrap items-center ">
                        Company
                    </div>
                    <div className="flex h-full items-center p-1">
                        <img src="src\assets\down.svg" alt=" down" className="h-5" />
                    </div>
                </NavLink> */}
                <div className="flex gap-1 ml-3">
                    <div className="flex h-full items-center">
                        <img src="src\assets\download.svg" alt="download logo" className="h-4" />
                    </div>
                    <button className="flex h-full items-center text-blue-950 font-semibold cursor-pointer">
                        Download App
                    </button>
                </div>
                <div className="flex h-15 items-center">
                    <button className="flex rounded-full h-9 bg-blue-950 pl-0.5 pr-5 cursor-pointer">
                        <div className="flex items-center">
                            <img src="src\assets\logoutImg.svg" alt="Sign In" className="h-8" />
                            <div className="text-white font-semibold ml-2">Sign In</div>
                        </div>

                    </button>
                </div>
            </nav>
        </div>
    )
}
