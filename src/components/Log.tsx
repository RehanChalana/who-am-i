
type Props = {
    type: "INFO" | "OK" | "WARN" | "ERROR",
    message: string
};

export default function Log({type, message} : Props) {
    return (
        <div className="flex text-lg font-semibold">
            <div className="text-zinc-600">[10:09:01]</div>
            {
                type === "WARN" ? (<div className="text-yellow-500">[{type}]</div>)
                : type == "ERROR" ? (<div className="text-red-500">[{type}]</div>)
                : (<div className="text-green-500">[{type}]</div>) 
            }
            <div className="text-zinc-400">{message}</div>
        </div>
    )
}