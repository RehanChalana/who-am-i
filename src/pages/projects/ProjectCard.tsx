import { GoDotFill } from "react-icons/go";
import { GoDot } from "react-icons/go";
import { LuMonitorPlay } from "react-icons/lu";

import type { IconType } from "react-icons";


type Props = {
    theme : string;
    imgSrc : string;
    name : string;
    shortDesc : string;
    longDesc : string;
    techStack : string[];
    gitHubUrl? : string
    icon : IconType
}

export default function ProjectCard({theme, imgSrc, name, shortDesc, longDesc, techStack, gitHubUrl, icon : Icon} : Props) {

    const themeClasses = {
        blue : "border-blue-600 text-blue-600",
        red : "border-red-600 text-red-600",
        purple : "border-purple-600 text-purple-600",
        green : "border-green-600 text-green-600"
    };

    return (
        <div className={`max-w-[28rem] border-2 font-mono rounded-lg  py-2 px-4 flex flex-col gap-2 bg-black/70 ${themeClasses[theme]}`}>
            <div className={`flex justify-between items-center border-b-2 py-1 px-2 ${themeClasses[theme]}`}>
                <div className="flex gap-2 text-xl">
                    <GoDotFill/>
                    <GoDotFill/>
                    <GoDot/>
                </div>

                <div className={`px-1 border-2 rounded-lg ${themeClasses[theme]}`}>
                    LIVE
                </div>
            </div>

            <div className="flex gap-4 items-center">
                <div className="text-5xl"><Icon/></div>
                <div>
                    <div className="text-xl font-bold">{name}</div>
                    <div className="text-zinc-400">{shortDesc}</div>
                </div>
            </div>

            <div>
                <img src={imgSrc}></img>
            </div>

            <div className={`px-2 pb-4 border-b-2 ${themeClasses[theme]}`}>
                <div className="text-zinc-400">{longDesc}</div>
            </div>

            <div>
                <div className="font-semibold">Tech Stack</div>
                <div className={`flex flex-wrap gap-2 mt-2 border-b-2 ${themeClasses[theme]} pb-4`}>
                    {techStack.map((name, key) => (
                        <div className={`border-2 py-1 px-2 text-lg font-semibold font-mono
                        rounded-md ${themeClasses[theme]}`}>
                            {name}
                        </div>
                    ))}
                </div>
            </div>

            <div className="flex gap-2 font-semibold">
                <div>&gt; View Project</div>
                <a href={gitHubUrl}>|  &gt; GitHub</a>
            </div>
        </div>
    )
}