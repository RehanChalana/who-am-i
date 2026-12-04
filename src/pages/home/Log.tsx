
type Props = {
    time : string,
    type: "INFO" | "OK" | "WARN" | "ERROR",
    message: string
};



export default function Log({type, message, time} : Props) {

    return (
        <div className="flex min-w-0 text-sm @[440px]:text-base @[560px]:text-lg leading-snug font-semibold truncate" title={`[${time}] [${type}] ${message}`}>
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
