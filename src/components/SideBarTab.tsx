import type { IconBaseProps, IconType } from "react-icons";

type Props = {
    label : string;
    desc : string;
    icon : IconType
}

export default function SideBarTab({label, desc, icon : Icon} : Props) {
    return (
        <div className="group font-mono hover:border-2 border-green-600 rounded-lg hover:scale-103 transition-all duration-100 ease-in">
            <div className="flex p-2 items-center gap-4  rounded-lg text-sm hover:font-bold ">
            <Icon className="text-4xl text-zinc-700 group-hover:text-green-600"/>
            <div>
                <div className="text-gray-500 group-hover:text-emerald-500 text-sm">{label}</div>
                <div className="text-gray-500 text-sm">{desc}</div>
            </div>
            </div>
        </div>
    )
}