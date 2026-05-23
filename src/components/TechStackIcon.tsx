import StackIcon from "tech-stack-icons";

type Props = {
    name : string;
    caption : string;
};

export default function TechStackIcon({name, caption} :Props) {
    return (
        <div className="border-2 border-green-800 flex items-center rounded-lg px-2 py-1 gap-2">
            <StackIcon name={name} className="size-6"/>
            <div className="text-zinc-400 font-mono text-lg font-bold">{caption}</div>
        </div>
    )
}