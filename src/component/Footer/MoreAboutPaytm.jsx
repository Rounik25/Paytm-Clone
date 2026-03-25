import { X, Plus } from "lucide-react"
import logo1 from "../../assets/Footer_img/logo1.svg"
import logo2 from "../../assets/Footer_img/logo2.svg"
import logo3 from "../../assets/Footer_img/logo3.svg"
import security1 from "../../assets/Footer_img/security1.png"
import security2 from "../../assets/Footer_img/security2.svg"
import security3 from "../../assets/Footer_img/security3.svg"
import security4 from "../../assets/Footer_img/security4.svg"
import security5 from "../../assets/Footer_img/security5.svg"
import security6 from "../../assets/Footer_img/security6.svg"

export function MoreAboutPaytm({open, handleClick}){
    return(
        <div className="flex flex-col w-full">
            <div className="flex text-md text-gray-600 gap-4 items-start">
                <button
                    className="cursor-pointer pt-1"
                    onClick={() => {handleClick("moreAboutPaytm")}}
                >
                    {
                        open === "moreAboutPaytm" ? <X size={18} /> : <Plus size={18} />
                    }
                </button>
                <div className="flex flex-col w-full">
                    <button className="cursor-pointer flex w-full gap-4 font-bold text-gray-500" onClick={() => {handleClick("moreAboutPaytm")}}>
                        <div>More about Paytm</div>
                        <div className="flex-1 border-b border-gray-500"></div>
                    </button>
                    {open === "moreAboutPaytm" && 
                        <div className="flex w-full text-gray-500 py-5">
                            <div className="flex flex-col gap-3">
                                <div className="text-sm font-semibold text-gray-800">Paytm - India's Most Trusted Platform for BHIM UPI Payments, Money Transfers, Recharges, and other online payments</div>
                                <div className="text-xs">Paytm - India’s largest digital payment app makes it secure and seamless to pay using UPI, make bill payments, recharge mobiles, DTH, data card & Metro Card etc anywhere in India.</div>
                                <div className="text-xs text-gray-800 font-semibold">Pay Using Paytm UPI with Ease</div>
                                <div className="text-xs">Experience the epitome of convenience with Paytm's flawless UPI integration. Whether you're sending money to a friend, shopkeeper, or family, or making a purchase online, our user-friendly interface ensures a hassle-free experience. Enjoy swift and secure transactions with just a few taps, as we've streamlined the process to fit seamlessly into your busy lifestyle.</div>
                                <div className="text-xs pt-1">Stay in the loop with instant notifications on your transactions. Receive alerts for every payment, ensuring you're always in control of your finances. Our commitment to transparency empowers you with real-time updates, giving you the confidence that each transaction is executed with precision.</div>
                                <div className="text-xs text-gray-800 font-semibold">Pay All Your Bills with Paytm Anytime, Anywhere</div>
                                <div className="text-xs">Your one-stop solution for effortlessly managing and paying all your bills online. We understand the complexities of modern life, and our mission is to simplify the way you handle your financial responsibilities. With our user-friendly platform, you can easily pay your electricity, landline, water, phone bills, and more in just a few clicks. No more juggling multiple accounts or standing in long queues—Paytm consolidates all your bill payments into a convenient digital hub. Embrace convenience with Paytm and enjoy the ease of managing your bills in the digital age.</div>
                                <div className="text-xs">Effortlessly make mobile bill payments through our safe methods, processed through secured gateways for
                                    <a href="" className="text-sky-400 font-bold"><span className="text-gray-500 font-normal"></span> Airtel Recharge</a>
                                    <a href="" className="text-sky-400 font-bold"><span className="text-gray-500 font-normal">,</span> Jio Recharge</a>
                                    <a href="" className="text-sky-400 font-bold"><span className="text-gray-500 font-normal">,</span> Vodafone Idea Recharge</a>
                                    <a href="" className="text-sky-400 font-bold"><span className="text-gray-500 font-normal">,</span> MTNL Recharge</a>
                                    <a href="" className="text-sky-400 font-bold"><span className="text-gray-500 font-normal">, </span> BSNL Recharge</a>
                                    <span> </span>and more. You can also pay landline bills of Airtel, BSNL, Hathway, Asianet Broadband, Alliance Broadband, Tata Play Fibre.
                                </div>
                                <div className="text-xs">Recharge your DTH online with ease. From
                                    <a href="" className="text-sky-400 font-bold"><span className="text-gray-500 font-normal"> </span>Tata Play recharge</a>
                                    <a href="" className="text-sky-400 font-bold"><span className="text-gray-500 font-normal">, </span>Airtel DTH recharge</a>
                                    <a href="" className="text-sky-400 font-bold"><span className="text-gray-500 font-normal">, </span>Videocon D2H recharge</a>
                                    <a href="" className="text-sky-400 font-bold"><span className="text-gray-500 font-normal">, </span>Sun Direct recharge</a>
                                    <a href="" className="text-sky-400 font-bold"><span className="text-gray-500 font-normal">, to </span>Dish TV recharge</a>
                                    <span> </span>and more just on Paytm.
                                </div>
                                <div className="text-xs">Got a data card to recharge? We've got your back there too. Get your
                                    <a href="" className="text-sky-400 font-bold"><span className="text-gray-500 font-normal"> </span>Airtel Data Card Recharge</a>
                                    <a href="" className="text-sky-400 font-bold"><span className="text-gray-500 font-normal">, </span>Vodafone Idea Data Card Recharge</a>
                                    <a href="" className="text-sky-400 font-bold"><span className="text-gray-500 font-normal">, </span>Jio Data Card Recharge</a>
                                    <a href="" className="text-sky-400 font-bold"><span className="text-gray-500 font-normal">, </span>BSNL Data Card Recharge</a>
                                    <a href="" className="text-sky-400 font-bold"><span className="text-gray-500 font-normal"> and </span>MTNL Data Card Recharge</a>
                                    <span> </span>now on Paytm.
                                </div>
                                <div className="text-xs"><span className="text-gray-800 font-semibold">Make electricity bill payment</span>? Pay your
                                    <a href="" className="text-sky-400 font-bold"><span className="text-gray-500 font-normal"> </span>electricity bills online</a>
                                    <span> </span>on Paytm and avoid waiting in queues for hours. Whether you want to make
                                    <a href="" className="text-sky-400 font-bold"><span className="text-gray-500 font-normal"> </span>Goa Electricity Bill Payment</a>
                                    <a href="" className="text-sky-400 font-bold"><span className="text-gray-500 font-normal">, </span>Bihar Electricity Bill Payment</a>
                                    <a href="" className="text-sky-400 font-bold"><span className="text-gray-500 font-normal">, </span>Haryana Electricity Bill Payment</a>
                                    <a href="" className="text-sky-400 font-bold"><span className="text-gray-500 font-normal">, </span>Maharashtra Electricity Bill Payment</a>
                                    <a href="" className="text-sky-400 font-bold"><span className="text-gray-500 font-normal">, </span>Punjab Electricity Bill Payment</a>
                                    <a href="" className="text-sky-400 font-bold"><span className="text-gray-500 font-normal">, or </span>Telangana Electricity Bill Payment</a>
                                    <span>, </span>we've got you covered.
                                </div>
                                <div className="text-xs"> <span className="text-gray-800 font-semibold">Make Gas, Water And Municipal Bill Payment</span>? Pay your gas, water and
                                    <a href="" className="text-sky-400 font-bold"><span className="text-gray-500 font-normal"> </span>municipal bills</a>
                                    <span> </span> within seconds for 
                                    <a href="" className="text-sky-400 font-bold"><span className="text-gray-500 font-normal"> </span>Delhi Jal Board</a>
                                    <span>, </span>Indore Municipal Corporation, Gwalior Municipal Corporation,
                                    <a href="" className="text-sky-400 font-bold"><span className="text-gray-500 font-normal"> </span>Bhopal Municipal Corporation</a>
                                    <a href="" className="text-sky-400 font-bold"><span className="text-gray-500 font-normal">, </span>Bangalore Water Supply and Sewage Board</a>
                                    , Surat Municipal Corporation, Pune Municipal Corporation,
                                    <a href="" className="text-sky-400 font-bold"><span className="text-gray-500 font-normal"> </span>Nagpur Municipal Corporation</a>
                                    <a href="" className="text-sky-400 font-bold"><span className="text-gray-500 font-normal">, </span>Uttrakhand Jal Sansthan</a>
                                    <a href="" className="text-sky-400 font-bold"><span className="text-gray-500 font-normal">, </span>Indraprastha Gas Limited, Gujarat Gas Limited</a>
                                    , Adani Gas Limited
                                    <a href="" className="text-sky-400 font-bold"><span className="text-gray-500 font-normal">, </span>Avantika Gas Limited</a>
                                    <a href="" className="text-sky-400 font-bold"><span className="text-gray-500 font-normal">, </span>Vadodara Gas Limited</a>
                                    <a href="" className="text-sky-400 font-bold"><span className="text-gray-500 font-normal">, </span>Maharashtra Natural Gas Ltd</a>
                                    <span> </span> and more.
                                    
                                </div>
                                <div className="text-xs text-gray-800 font-semibold">Book Online Tickets - Flight Tickets, Train Tickets & Bus Tickets with Ease</div>
                                <div className="text-xs">Save money and time by booking your travel tickets on Paytm. You can find <span> </span>
                                    <a href="" className="text-sky-400 font-bold">cheap flight tickets</a>
                                    , train tickets, and bus tickets on Paytm. Compare the prices, get schedules, pick the best-suited seat, and experience easy ticket booking services online. You can also save money on your travel by applying promo codes on flights, buses & trains to get cashback in your Paytm UPI on your travel tickets.
                                </div>
                                <div className="text-xs"><span className="text-gray-800 font-semibold">Flight Tickets</span>- Just enter your boarding and destination city to know all the flight ticket prices for both<span> </span>
                                    <a href="" className="text-sky-400 font-bold">domestic flights</a> <span> and </span>
                                    <a href="" className="text-sky-400 font-bold">international flights.</a>
                                </div>
                                <div className="text-xs"><span className="text-gray-800 font-semibold">Train Ticket Booking</span> <span>- </span>
                                    <a href="" className="text-sky-400 font-bold">Check PNR status</a>, find train schedule, and <span> </span>
                                    <a href="" className="text-sky-400 font-bold">get train seat availability</a> <span> </span>for your online <span> </span>
                                    <a href="" className="text-sky-400 font-bold">train ticket bookings</a>. Just enter your boarding and destination station or city to know all the train ticket prices. Make instant train reservations through Paytm and save money with cashback.
                                </div>
                                <div className="text-xs">Bus Tickets- Make fast online <span> </span>
                                    <a href="" className="text-sky-400 font-bold">bus ticket booking</a><span> </span> for both AC and non-AC buses, private and government buses on Paytm. Find all the buses and timings along with bus ticket offers for your bus tickets.
                                </div>
                                <div className="text-xs text-gray-800 font-semibold">Book Events, Movies, and Endless Entertainment with Paytm</div>
                                <div className="text-xs">Relive the moment and revive your daily routine with an amazing experience at an incredible amusement park. Find movie showtimes, and movie theaters to book your movie tickets online and get movie ticket offers.</div>
                                <div className="text-xs">Enjoy the hottest buzz in the town, and do not miss out on the latest shows and events of your favorite artists, be it a music concert or booking a ticket to your favorite standup comedy show, you can do it all without hassle on Paytm. Our entertainment section enables you to book tickets online for Movies and Events in a matter of a few clicks and escape from your busy schedule.</div>
                                <div className="flex gap-3">
                                    <div className="flex w-1/4 rounded-lg border border-gray-400 px-7 py-2 items-center h-30 gap-2">
                                        <div className="w-30">
                                            <img src={logo1} alt="logo1" />
                                        </div>
                                        <div className="text-sm text-black">
                                            <span className="font-semibold">24X7 Help </span> If we fall short of, your expectaitons in any way, let us know.
                                        </div>
                                    </div>
                                    <div className="flex w-3/8 rounded-lg border border-gray-400 px-7 py-2 items-center h-30 gap-2">
                                        <div className="w-30">
                                            <img src={logo2} alt="logo2" />
                                        </div>
                                        <div className="text-sm text-black">
                                            <span className="font-semibold">100% Assurance </span> If you face any issue, your money is immediately refunded. Sit back shop on.
                                        </div>
                                    </div>
                                    <div className="flex w-3/8 rounded-lg border border-gray-400 px-7 py-2 items-center h-30 gap-2">
                                        <div className="w-30">
                                            <img src={logo3} alt="logo3" />
                                        </div>
                                        <div className="text-sm text-black">
                                            <span className="font-semibold">Paytm Trust </span> Your money is yours. All refunds come with no question asked guarantee.
                                        </div>
                                    </div>
                                </div>
                                <div className="flex gap-5">
                                    <div className="flex gap-5 justify-center w-200 items-center h-20 border rounded-xl">
                                        <button className="text-xs text-blue-800 font-medium hover:font-bold cursor-pointer" onClick={() => {}}>About Us</button>
                                        <button className="text-xs text-blue-800 font-medium hover:font-bold cursor-pointer" onClick={() => {}}>24x7 Help</button>
                                        <button className="text-xs text-blue-800 font-medium hover:font-bold cursor-pointer" onClick={() => {}}>Partner with us</button>
                                        <button className="text-xs text-blue-800 font-medium hover:font-bold cursor-pointer" onClick={() => {}}>Grievance policy</button>
                                        <button className="text-xs text-blue-800 font-medium hover:font-bold cursor-pointer" onClick={() => {}}>Blog</button>
                                        <button className="text-xs text-blue-800 font-medium hover:font-bold cursor-pointer" onClick={() => {}}>Bug bounty</button>
                                        <button className="text-xs text-blue-800 font-medium hover:font-bold cursor-pointer" onClick={() => {}}>Privacy</button>
                                        <button className="text-xs text-blue-800 font-medium hover:font-bold cursor-pointer" onClick={() => {}}>Terms & Conditions</button>
                                    </div>
                                    <button className="h-20 w-35 px-5 text-black font-semibold text-md border border-sky-400 items-center rounded-lg text-left hover:bg-cyan-300 hover:text-white">Become a Seller & Earn</button>
                                    <button className="h-20 w-35 px-5 text-black font-semibold text-md border border-sky-400 items-center rounded-lg text-left hover:bg-cyan-300 hover:text-white">Paytm for Bussiness</button>
                                </div>
                                <div className="flex h-50 pt-14 gap-3 text-gray-800">
                                    <div className="flex flex-col gap-3 w-1/3 text-xs">
                                        <div className="font-bold">
                                            Be Safe. Be Vigilant
                                        </div>
                                        <div>
                                            Please do not share your Paytm password, Credit/Debit card pin, other confidential information with anyone even if he/she claims to be from Paytm. We advise our customers to completely ignore such communications & report to us at cybercell@paytmbank.com
                                        </div>
                                    </div>
                                    <div className="flex flex-col gap-3 w-1/3 text-xs">
                                        <div className="font-bold">
                                            Disclaimers
                                        </div>
                                        <div>
                                            Cashback is 'Paytm loyalty cashback' given by 'Pay with Paytm' payment platform. It can be used to pay for goods & services sold by merchants that accept 'Pay with Paytm'    
                                        </div>
                                    </div>
                                    <div className="flex flex-col gap-3 w-1/3 text-xs">
                                        <div className="font-bold">
                                            Bank Grade Security with
                                        </div>
                                        <div className="grid grid-cols-[2fr_1fr_2fr_2fr] grid-rows-[1fr_1fr] gap-3">
                                            <img src={security1} alt="security img" />
                                            <img src={security2} alt="security img" />
                                            <img src={security3} alt="security img" />
                                            <img src={security4} alt="security img" />
                                            <img src={security5} alt="security img" className="w-20" />
                                            <img src={security6} alt="security img" className="w-20"/>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    }
                </div>
            </div>
        </div>
    )
}