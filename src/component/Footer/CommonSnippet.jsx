import { Plus, X } from "lucide-react"

export function CommonSnippet({open, handleClick, data, clickText}){
    return(
        <div className="flex flex-col w-full">
            <div className="flex text-md text-gray-600 gap-4 items-start">
                <button
                    className="cursor-pointer pt-1"
                    onClick={() => {handleClick(clickText)}}
                >
                    {
                        open === clickText ? <X size={18} /> : <Plus size={18} />
                    }
                </button>
                <div className="flex flex-col w-full">
                    <button className="cursor-pointer flex w-full gap-4 font-bold text-gray-500" onClick={() => {handleClick(clickText)}}>
                        <div className="">{clickText}</div>
                        <div className="flex-1 border-b border-gray-500"></div>
                    </button>
                    {open === clickText && 
                        <div className="grid grid-cols-[1fr_1fr_1fr_1fr_1fr_1fr] w-full text-gray-500 py-5 gap-8">
                            {data.map(d => {
                                return(
                                    <button key={d.text} className="text-xs cursor-pointer text-left flex" onClick={() => {window.open(d.link, "_blank")}}>{d.text}</button>
                                )
                            })}
                        </div>
                    }
                </div>
            </div>
        </div>
    )
}