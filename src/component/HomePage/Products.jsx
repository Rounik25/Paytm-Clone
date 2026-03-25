import { useState } from "react";
import { productData } from "../../utils/HomePage/productsData";
import { PopupProducts } from "./popupProducts";

const dataAll = {
    id: 6,
    name: "View All Products",
    icon: "src/assets/HomePage/Products/AllProduct.png",
    link: "/"
};

export function Products() {
    const [allProducts, setAllProducts] = useState(false);

    return (
        <>
            <div className="flex h-full w-full justify-evenly">
                {productData.map(data => {
                    return (
                        <button
                            key={data.id}
                            onClick={() => window.open(data.link, "_blank")}
                            className="flex flex-col h-40 w-30 p-5 pb-3 cursor-pointer justify-center hover:shadow-xl rounded-xl items-center"
                        >
                            <img src={data.icon} alt={data.name} className="h-15 w-fit p-1" />
                            <div className="flex flex-wrap h-15 text-sm text-center items-center p-1 font-semibold">
                                {data.name}
                            </div>
                        </button>
                    );
                })}

                {/* View All Button */}
                <button
                    key={dataAll.id}
                    onClick={() => setAllProducts(true)}
                    className="flex flex-col h-40 w-30 p-5 pb-3 cursor-pointer justify-center hover:shadow-xl rounded-xl items-center"
                >
                    <img src={dataAll.icon} alt={dataAll.name} className="h-15 w-fit p-1" />
                    <div className="flex flex-wrap h-15 text-sm text-center items-center p-1 font-semibold">
                        {dataAll.name}
                    </div>
                </button>
            </div>

            {/* Modal */}
            {allProducts && (
                <div className="fixed inset-0  flex items-center justify-center z-50">
                    
                    {/* Background overlay */}
                    <div
                        className="absolute inset-0 bg-black/50 bg-opacity-50"
                        onClick={() => setAllProducts(false)}
                    ></div>

                    {/* Modal content */}
                    <PopupProducts handleClick={() => setAllProducts(false)} />
                </div>
            )}
        </>
    );
}