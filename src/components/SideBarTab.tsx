import { Link } from "react-router-dom";
import type { IconType } from "react-icons";

type Props = {
    label: string;
    desc: string;
    icon: IconType;
    focus: boolean;
    href : string;
}

export default function SideBarTab({ label, desc, icon: Icon, focus , href}: Props) {
    return (
        <Link className={`group font-mono border-green-600 rounded-lg 
            hover:scale-103 transition-all duration-100 ease-in hover:border-2
            ${focus ? "border-2 scale-103 font-semibold" : ""}
        `} to={href}>
            <div className="flex p-2 items-center gap-4  rounded-lg text-sm hover:font-bold ">
                <Icon className={`text-4xl group-hover:text-green-600
                    ${focus ? "text-green-600" : "text-zinc-700"}
                `} />
                <div>
                    <div className={`group-hover:text-emerald-500 text-sm
                        ${focus ? "text-emerald-500" : "text-gray-500"}`}>
                            {label}
                    </div>
                    <div className="text-gray-500 text-sm">{desc}</div>
                </div>
            </div>
        </Link>
    )
}