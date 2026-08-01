
import type { IconType } from "react-icons";

type Props = {
    url : string;
    icon : IconType;
};


export default function TopBarIcon({url, icon : Icon} : Props) {
    return (
        <a href={url} className="border-2 border-green-800 px-3 py-2 rounded-lg text-green-600 text-2xl
        hover:border-green-400 hover:text-green-400 transition-all duration-100 ease-in-out bg-black/60">
            <Icon/>
        </a>
    )
}