import { ArrowRight } from "lucide-react";

export function Credit_Insurance() {
    return (
        <div className="flex w-295 gap-5">
            <div className="flex flex-col w-1/2 h-full bg-blue-100/45 rounded-2xl">

                <div className="flex flex-col h-1/2 w-full gap-5 pl-10 pr-5 pt-15">
                    <img src="src\assets\HomePage\CreditCard.avif" alt="Credit card" className="h-11 w-35" />
                    <div className="flex flex-col text-5xl font-semibold gap-3">
                        <span>
                            One destination for
                        </span>
                        <span className="text-cyan-500">
                            Credit Cards
                        </span>
                    </div>
                    <div className="flex text-xl pr-2 font-normal">
                        Paytm HDFC, SBI Card & Axis Bank Credit Card with assured Cashback and incredible offers.
                    </div>
                    <div className="flex gap-2 text-md">
                        <button
                            onClick={() => { }}
                            className="flex gap-1 font-medium hover:bg-blue-950 hover:text-white text-blue-950 border-1 border-blue-950 rounded-full px-3 py-1"
                        >
                            Apply Now
                            <ArrowRight strokeWidth={2} />
                        </button>
                        <img src="src\assets\HomePage\Banks.avif" alt="sbi" className="h-8 w-55" />
                    </div>
                </div>

                <div className="relative h-1/2 w-full overflow-hidden rounded-2xl">

                    {/* top background */}
                    <div className="absolute inset-x-0 top-0 h-1/2 bg-[#eaf1f8]" />

                    {/* bottom background */}
                    <div className="absolute inset-x-0 bottom-0 h-1/2 bg-[#f7f7f7]" />

                    {/* gradient waves (same origin, increasing height) */}

                    {/* smallest */}
                    <div className="absolute left-[-6rem] top-[6rem] h-16 w-[140%] rounded-full rotate-[-8deg] bg-gradient-to-r from-[#d8f6ff] to-[#9be7ff]" />

                    {/* medium */}
                    <div className="absolute left-[-6rem] top-[6rem] h-24 w-[140%] rounded-full rotate-[-8deg] bg-gradient-to-r from-[#8edfff] to-[#43c7ff]" />

                    {/* largest */}
                    <div className="absolute left-[-6rem] top-[6rem] h-32 w-[140%] rounded-full rotate-[-8deg] bg-gradient-to-r from-[#bfefff] to-[#7dd8ff]" />

                    {/* content */}
                    <div className="relative z-10 flex h-full items-center justify-center p-4">
                        <img
                            src="src/assets/HomePage/CreditCards2.avif"
                            alt="creditcards2"
                            className="max-h-full w-auto object-contain"
                        />
                    </div>
                </div>
            </div>
            <div className="flex flex-col w-1/2 h-full rounded-2xl bg-gradient-to-b from-cyan-100 to-white">
                <div className="flex flex-col h-1/2 w-full gap-5 pl-10 pr-5 pt-15">
                    <img src="src\assets\HomePage\PaytmInsurance.png" alt="Paythm insurance" className="h-11 w-35" />
                    <div className="flex flex-col text-5xl font-semibold gap-3">
                        <span>
                            Insurance Ka
                        </span>
                        <span className="text-cyan-500">
                            Super Market
                        </span>
                    </div>
                    <div className="flex text-xl pr-2 font-normal">
                        A Smart, Simple & Transparent Platform to Explore & Purchase Insurance.
                    </div>
                    <div className="flex gap-2 text-md">
                        <button
                            onClick={() => { }}
                            className="flex gap-1 font-medium hover:bg-blue-950 hover:text-white text-blue-950 border-1 border-blue-950 rounded-full px-3 py-1"
                        >
                            Get it Now
                            <ArrowRight strokeWidth={2} />
                        </button>
                    </div>
                </div>
                <div className="flex h-1/2 w-full">
                    <img src="src\assets\HomePage\familyImg.avif" alt="familyImg" />
                </div>
            </div>
        </div>
    )
}