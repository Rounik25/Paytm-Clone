import { ArrowRight } from "lucide-react";

export function PaytmMoney(){
    return (
        <div className="flex w-295 h-full bg-white rounded-xl">
            <div className="w-1/2 h-full flex flex-col gap-3 py-5 pl-25 justify-center">
                <img src="src\assets\HomePage\PaytmMoneyLogo.webp" alt="paytm money logo" className="h-12 w-34" />
                <div className="text-3xl font-semibold">Switch to Paytm Money. <br />Pay Less, Trade More.</div>
                <div className="text-4xl text-sky-400 font-bold">Margin Trading Facility (MTF) at 7.99%* p.a.</div>
                <div className="text-xl font-medium">Get up to 4X Buying Power on 1200+ Stocks at Low Interest Rates with Margin Trading Facility by Paytm Money.</div>
                <button
                    onClick={() => {}}
                    className="cursor-pointer flex gap-1 w-fit text-white font-md font-semibold bg-blue-950 px-5 py-1 border border-blue-950 hover:bg-white hover:text-blue-950 rounded-full"
                >
                    Invest With MTF
                    <ArrowRight />
                </button>
                <div className="text-smallest text-gray-500">Investment in securities market are subject to market risks, read all the related documents carefully <br />before investing. The securities are quoted as an example and not as a recommendation. Margin Funding <br /> as subject to the provisions of SEBI Circular CIR/MRD/DP/54/2017 dated June 13, 2017, and the terms and <br /> conditions mentioned in rights and obligations statement issued by the Paytm Money Limited. For detailed <br /> disclaimer please visit: <a href="https://www.paytmmoney.com" className="text-sky-400">https://www.paytmmoney.com</a></div>
            </div> 
            <div className="w-1/2 h-full flex flex-col">
                <img src="src\assets\HomePage\PaytmMoney.avif" alt="PaytmMoney" className="object-cover rounded-xl"/>
            </div>
        </div>
    )
}