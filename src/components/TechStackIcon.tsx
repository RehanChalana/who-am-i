import StackIcon from "tech-stack-icons";

type Props = {
    name : string;
    caption : string;
};

export default function TechStackIcon({name, caption} :Props) {
    return (
        <div className="border-2 border-green-800 flex items-center rounded-lg px-2 py-1 gap-2
        text-lg text-zinc-400 hover:text-xl hover:border-green-600 hover:text-zinc-200
        transition-all duration-100 ease-in-out">
            <StackIcon name={name} className="size-6"/>
            <div className="font-mono font-bold">{caption}</div>
        </div>
    )
}