import { useState } from "react";
import { MoreAboutPaytm } from "./component/Footer/MoreAboutPaytm";
import { Career } from "./component/Footer/Career";
import { CommonSnippet } from "./component/Footer/CommonSnippet";
import { investorData, companyData, rechargeAndBillsData, loanAndInsuranceData, bookTravelData, investmentsData, loansAndCreditData, financialToolsData } from "./utils/Footer/headingData";
import facebook from "./assets/Footer_img/facebook.svg"
import instagram from "./assets/Footer_img/instagram.svg"
import linkedin from "./assets/Footer_img/linkedin.svg"
import twitter from "./assets/Footer_img/twitter.svg"
import youtube from "./assets/Footer_img/youtube.svg"



export function Footer(){
    const [open, setOpen] = useState("")
    function handleClick(str){
        open === str ? setOpen("") : setOpen(str)
    }
    return (
        <div className="flex flex-col w-full items-center">
            <div className="flex flex-col items-center pt-10 gap-5 h-auto border-b border-gray-500 pb-12 w-295">
                <div className="flex w-295"><CommonSnippet open={open} handleClick={handleClick} data={investorData} clickText="Investor Relations"/></div>
                <div className="flex w-295"><MoreAboutPaytm open={open} handleClick={handleClick} /></div>
                <div className="flex w-295"><CommonSnippet open={open} handleClick={handleClick} data={companyData} clickText="Company"/></div>
                <div className="flex w-295"><Career /></div>
                <div className="flex w-295"><CommonSnippet open={open} handleClick={handleClick} data={rechargeAndBillsData} clickText="Recharge & pay bills"/></div>
                <div className="flex w-295"><CommonSnippet open={open} handleClick={handleClick} data={loanAndInsuranceData} clickText="Pay Loan EMI, Insurance Premiums & Education Fee" /></div>
                <div className="flex w-295"><CommonSnippet open={open} handleClick={handleClick} data={bookTravelData} clickText="Book Travel & Entertainment" /></div>
                <div className="flex w-295"><CommonSnippet open={open} handleClick={handleClick} data={investmentsData} clickText="Investment & Miscellaneous" /></div>
                <div className="flex w-295"><CommonSnippet open={open} handleClick={handleClick} data={loansAndCreditData} clickText="Loans and Credit Cards" /></div>
                <div className="flex w-295"><CommonSnippet open={open} handleClick={handleClick} data={financialToolsData} clickText="Financial Tools & Calculators" /></div>
            </div>
            <div className="py-10 flex text-sm text-gray-500 w-295">
                <div className="flex-1">© 2025 Paytm</div>
                <div className="flex gap-3 items-center">
                    <div>Follow Us</div>
                    <img src={facebook} alt="facbook" className="cursor-pointer"/>
                    <img src={twitter} alt="x" className="cursor-pointer"/>
                    <img src={youtube} alt="yt" className="cursor-pointer"/>
                    <img src={linkedin} alt="linkedin" className="cursor-pointer"/>
                    <img src={instagram} alt="insta" className="cursor-pointer"/>
                </div>
            </div>
            <div className="w-full h-3.5 bg-sky-400"></div>
            <div className="w-full h-3.5 bg-blue-900"></div>
        </div>
    )
}
