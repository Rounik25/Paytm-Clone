import NavDropdown from "./component/Navbar/Dropdown";
import { RechargeBillsData, TicketBookingData, PaymentServicesData, paytmForBusinessData, companyData } from "./utils/Navbar/dropdown_data";
import PaytmLogo from "./assets/PaytmLogo.svg"
import download from "./assets/download.svg"
import logoutImg from "./assets/logoutImg.svg"
import { Link } from "react-router-dom";

export function Navbar(){
    return(
        <div className="flex h-full w-300 items-center justify-between">
            <div className="flex justify-center items-center h-full pr-5 pl-2">
                <Link to="/">
                    <img src={PaytmLogo} alt="Navbar logo" className="cursor-pointer" />
                </Link>
            </div>
            <nav className="flex sm:gap-5 text-sm flex-1 justify-evenly">
                <NavDropdown label="Recharge & Bills" data={RechargeBillsData} dimBackground />
                <NavDropdown label="Ticket Booking" data={TicketBookingData} dimBackground />
                <NavDropdown label="Payments & Services" data={PaymentServicesData} dimBackground />
                <NavDropdown label="Paytm for Business" data={paytmForBusinessData} dimBackground />
                <NavDropdown label="Company" data={companyData} dimBackground />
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
                        <img src={download} alt="download logo" className="h-4" />
                    </div>
                    <button className="flex h-full items-center text-blue-950 font-semibold cursor-pointer">
                        Download App
                    </button>
                </div>
                <div className="flex h-15 items-center">
                    <button className="flex rounded-full h-9 bg-blue-950 pl-0.5 pr-5 cursor-pointer">
                        <div className="flex items-center">
                            <img src={logoutImg} alt="Sign In" className="h-8" />
                            <div className="text-white font-semibold ml-2">Sign In</div>
                        </div>

                    </button>
                </div>
            </nav>
        </div>
    )
}
