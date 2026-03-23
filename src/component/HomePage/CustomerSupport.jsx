import { ArrowRight } from "lucide-react";

export function CustomerSupport(){
    return(
        <div className="flex h-full w-298 rounded-full py-3 px-6 bg-gradient-to-b from-blue-500 to-cyan-500 text-white">
            <div className="flex flex-1">
                <div className="flex h-full w-full items-center gap-5 font-semibold text-lg">
                    <img src="src\assets\PaytmLogo2.png" alt="PaytmLogo" className="h-11 w-11" />
                    <span>24X7 Trusted customer support to assist and help you in every step of your journey</span>
                </div>
            </div>
            <div className="flex font-medium items-center">
                <button
                    className="flex border border-white px-4 py-1 rounded-full items-center gap-1"
                    onClick={() => {}}
                >
                    Learn More
                    <ArrowRight className="text-white h-5 w-4 pt-1" strokeWidth={3}/>
                </button>
            </div>
        </div>
    )
}