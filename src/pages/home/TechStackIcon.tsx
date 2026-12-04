import StackIcon from "tech-stack-icons";

type Props = {
    name : string;
    caption : string;
};

export default function TechStackIcon({name, caption} :Props) {
    return (
        <div className="border-2 border-green-800 flex items-center rounded-lg px-1.5 @sm:px-2 py-1 gap-1 @sm:gap-1.5
        text-xs @sm:text-sm @2xl:text-base text-zinc-400 hover:border-green-600 hover:text-zinc-100
        transition-all duration-100 ease-in-out">
            <StackIcon name={name} className="size-4 @sm:size-5 @2xl:size-6"/>
            <div className="font-mono font-bold whitespace-nowrap">{caption}</div>
        </div>
    )
}
