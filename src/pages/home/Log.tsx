
type Props = {
    time : string,
    type: "INFO" | "OK" | "WARN" | "ERROR",
    message: string
};



export default function Log({type, message, time} : Props) {

    return (
        <div className="flex text-sm sm:text-base lg:text-lg font-semibold truncate">
            <div className="text-zinc-600 shrink-0">[{time}]</div>
            {
                type === "WARN" ? (<div className="text-yellow-500 shrink-0">[{type}]</div>)
                : type === "ERROR" ? (<div className="text-red-500 shrink-0">[{type}]</div>)
                : (<div className="text-green-500 shrink-0">[{type}]</div>) 
            }
            <div className="text-zinc-400 truncate">{message}</div>
        </div>
    )
}