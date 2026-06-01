
type Props = {
    time : string,
    type: "INFO" | "OK" | "WARN" | "ERROR",
    message: string
};



export default function Log({type, message, time} : Props) {

    return (
        <div className="flex text-lg font-semibold max-w-[30rem] truncate">
            <div className="text-zinc-600">[{time}]</div>
            {
                type === "WARN" ? (<div className="text-yellow-500">[{type}]</div>)
                : type == "ERROR" ? (<div className="text-red-500">[{type}]</div>)
                : (<div className="text-green-500">[{type}]</div>) 
            }
            <div className="text-zinc-400">{message}</div>
        </div>
    )
}