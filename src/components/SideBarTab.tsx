import { Link } from "react-router-dom";
import type { IconType } from "react-icons";

type Props = {
    label: string;
    shortLabel?: string;
    desc: string;
    icon: IconType;
    focus: boolean;
    href : string;
}

export default function SideBarTab({ label, shortLabel, desc, icon: Icon, focus , href}: Props) {
    return (
        <Link
            title={`${label} - ${desc}`}
            className={`group font-mono border-green-600 rounded-lg
            hover:scale-[1.03] transition-all duration-100 ease-in hover:border-2
            ${focus ? "border-2 scale-[1.03] font-semibold" : ""}
        `} to={href}>
            <div className="flex flex-col xl:flex-row p-1.5 xl:p-2 items-center justify-center xl:justify-start gap-0.5 xl:gap-4 rounded-lg hover:font-bold">
                <Icon className={`text-2xl xl:text-4xl shrink-0 group-hover:text-green-600
                    ${focus ? "text-green-600" : "text-zinc-700"}
                `} />
                <div className={`xl:hidden text-[0.6rem] leading-tight text-center group-hover:text-emerald-500
                    ${focus ? "text-emerald-500" : "text-gray-500"}`}>
                    {shortLabel ?? label}
                </div>
                <div className="hidden xl:block min-w-0">
                    <div className={`group-hover:text-emerald-500 text-sm truncate
                        ${focus ? "text-emerald-500" : "text-gray-500"}`}>
                            {label}
                    </div>
                    <div className="text-gray-500 text-sm truncate">{desc}</div>
                </div>
            </div>
        </Link>
    )
}
