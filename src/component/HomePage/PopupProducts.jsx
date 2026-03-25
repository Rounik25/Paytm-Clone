import { productDataAll } from "../../utils/HomePage/productsData";

export function PopupProducts({ handleClick }) {
    return (
        <div className="bg-white rounded-xl w-310 h-180 shadow-lg z-10 p-2 flex flex-col">
            
            {/* Header */}
            <div className="flex justify-end shrink-0 p-3">
                <button onClick={handleClick}>
                    <img src="src/assets/HomePage/close.svg" alt="close" />
                </button>
            </div>

            {/* Only this part scrolls */}
            <div className="flex-1 min-h-0 overflow-y-auto custom-scrollbar px-16 pb-14">
                <div className="flex flex-col gap-10 pt-6">
                    {productDataAll.map((section) => (
                        <div key={section.title} className="flex flex-col gap-5">
                            <div className="text-2xl font-semibold">{section.title}</div>

                            <div className="grid grid-cols-8 gap-y-5">
                                {section.products.map((product) => (
                                    <button
                                        key={product.id}
                                        className="w-32 cursor-pointer flex flex-col items-center"
                                        onClick={() => window.open(product.link, "_blank")}
                                    >
                                        <div className="h-16 flex justify-center items-center">
                                            <img
                                                src={product.icon}
                                                alt={product.name}
                                                className="h-12 w-12"
                                            />
                                        </div>
                                        <div className="text-center px-2">
                                            {product.name}
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}