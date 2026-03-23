import { ArrowRight } from "lucide-react"

export function PaytmBussiness() {
    return (
        <div className="flex w-295 h-full rounded-xl bg-white">
            <div className="w-1/2 h-full flex flex-col py-5 pl-25 pr-10 justify-center gap-3">
                <img src="src\assets\HomePage\PaytmBussiness2.png" alt="paytm logo" className="w-18 h-12"/>
                <div className="flex flex-col gap-1">
                    <div className="text-4xl font-semibold">Accepts paytments </div>
                    <div className="text-4xl text-sky-400 font-semibold">online & offline</div>
                </div>
                <div className="font-medium text-lg">Millions of small & big businesses use Paytm to <br /> accept payments anywhere any time with a wide <br /> range of solutions for all kind of merchants</div>
                <button
                    onClick={() => { }}
                    className="cursor-pointer flex gap-1 w-fit text-white font-md font-semibold bg-blue-950 px-5 py-1 border border-blue-950 hover:bg-white hover:text-blue-950 rounded-full"
                >
                    Learn More
                    <ArrowRight />
                </button>
            </div>
            <div className="w-1/2 h-full">
                <img src="src\assets\HomePage\PaytmBussiness.avif" alt="paytmBussiness" />
            </div>
        </div>
    )
}