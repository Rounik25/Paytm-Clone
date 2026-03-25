import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom";

export function ToBeUpdated(){
    const [time, setTime] = useState(5);
    const navigate = useNavigate()
    useEffect(() => {
        if (time > 0){
            setTimeout(() => {
                setTime(time-1)
            }, 1000);
        }
        else{
            navigate("/")
        }
    },[time, navigate])
    return(
        <div className="flex justify-center items-center p-20">
            <div className="flex flex-col w-250 h-100 justify-center items-center bg-white rounded-xl gap-10">
                <div className="text-5xl font-semibold">Site To Be Updated</div>
                <div className="font-3xl">Redirecting back to homepage in {time}s</div>

            </div>
        </div>
    )
}