export function PopupProducts({ handleClick }) {
    return (
        <div className="relative bg-white rounded-xl w-310 h-180 shadow-lg z-10 p-2">

            {/* Scrollable container */}
            <div className="w-full h-full overflow-y-auto custom-scrollbar">
                <div className="flex w-full justify-end p-3">
                    <button
                        onClick={handleClick}
                    >
                        <img src="src/assets/HomePage/close.svg" alt="close" />
                    </button>
                </div>
                <div className="flex flex-col w-full py-14 px-18">
                    
                </div>

            </div>
        </div>
    );
}