export function PayAnyone() {
    return (
        <div className="flex h-full w-295 rounded-xl bg-white">
            <div className="flex items-center justify-center w-1/2">
                <div className="flex flex-col px-22 gap-3">
                    <div className="flex justify-start">
                        <img src="src\assets\PaytmLogo.svg" alt="Paytm Logo" />
                    </div>
                    <div className="flex flex-wrap justify-start text-5xl font-semibold">
                        <span className="text-black">
                            Pay anyone directly from your <span className="text-sky-500">bank account</span>
                        </span>
                    </div>
                    <div className="text-lg font-medium">
                        <span>Pay anyone, everywhere. Make contactless & secure payments in-stores or online using Paytm UPI or Directly from your Bank Account. Plus, send & receive money from anyone.</span>
                    </div>
                    <div className="flex gap-2"> 
                        <img src="src\assets\HomePage\AppStore.avif" alt="appstore" className="w-37 h-11 cursor-pointer" />
                        <img src="src\assets\HomePage\GooglePaly.avif" alt="googleplay" className="w-37 h-11 cursor-pointer" />
                    </div>
                </div>
            </div>
            <div className="w-1/2">
                <img src="src\assets\HomePage\PayAnyone.avif" alt="PayAnyone" />
            </div>
        </div>
    )
}