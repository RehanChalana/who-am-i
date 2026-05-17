
import type { IconBaseProps, IconType } from "react-icons";

type Props = {
    url : string;
    icon : IconType;
};


export default function TopBarIcon({url, icon : Icon} : Props) {
    return (
        <a href={url} className="border-2 border-green-800 px-3 py-2 rounded-lg text-green-600 text-2xl">
            <Icon/>
        </a>
    )
}