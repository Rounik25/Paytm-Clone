import { productData } from "../../utils/HomePage/productsData"

const dataAll = {
    id: 6,
    name: "View All Products",
    icon: "src/assets/HomePage/Products/AllProduct.png",
    link: "/"
}

export function Products() {
    return (
        <div className="flex h-full w-full justify-evenly">
            {productData.map(data => {
                return (
                    <button
                        key={data.id}
                        onClick={() => window.open(data.link, "_blank")}
                        className="flex flex-col min-h-0 min-w-0 h-40 w-30 p-5 pb-3 cursor-pointer justify-center hover:shadow-xl rounded-xl items-center"
                    >
                        <img src={data.icon} alt="Mobile Recharge" className="h-15 w-fit p-1" />
                        <div className="flex flex-wrap h-15 text-sm text-center items-center p-1 font-semibold">{data.name}</div>
                    </button>
                )
            })}
            <button
                key={dataAll.id}
                onClick={() => {}}
                className="flex flex-col min-h-0 min-w-0 h-40 w-30 p-5 pb-3 cursor-pointer justify-center hover:shadow-xl rounded-xl items-center"
            >
                <img src={dataAll.icon} alt="Mobile Recharge" className="h-15 w-fit p-1" />
                <div className="flex flex-wrap h-15 text-sm text-center items-center p-1 font-semibold">{dataAll.name}</div>
            </button>
        </div>
    )
}

