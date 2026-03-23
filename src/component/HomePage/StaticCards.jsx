export function StaticCards(){
    return(
        <div className="flex h-full w-295 gap-5 justify-center">
            <button 
                className="flex h-full w-full cursor-pointer rounded-xl"
            >
                <img
                    src="src\assets\HomePage\Static1.avif"
                    alt="MobileRecharge"
                    className="w-full h-full object-cover"
                />
            </button>
            <button 
                className="flex h-full w-full cursor-pointer rounded-xl"
            >
                <img
                    src="src\assets\HomePage\Static2.avif"
                    alt="MobileRecharge"
                    className="w-full h-full object-cover"
                />
            </button>
            <button 
                className="flex h-full w-full cursor-pointer rounded-xl"
            >
                <img
                    src="src\assets\HomePage\Static3.avif"
                    alt="MobileRecharge"
                    className="w-full h-full object-cover"
                />
            </button>
        </div>
    )
}