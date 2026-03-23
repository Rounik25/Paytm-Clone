export function Recharge() {
    return (
        <div className="flex h-full w-295 gap-5 justify-center">
            <button 
                className="flex h-full w-full hover:scale-102 transform transition duration-200 cursor-pointer"
            >
                <img
                    src="src/assets/HomePage/DoMobileRecharge.avif"
                    alt="MobileRecharge"
                    className="w-full h-full object-cover"
                />
            </button>

            <button 
                className="flex h-full w-full hover:scale-102 transform transition duration-200 cursor-pointer"
            >
                <img
                    src="src\assets\HomePage\BroadbandRecharge.png"
                    alt="MobileRecharge"
                    className="w-full h-full object-cover"
                />
            </button>
        </div>
    )    
}