import { GoDotFill } from "react-icons/go";
import { GoDot } from "react-icons/go";
import { LuMonitorPlay } from "react-icons/lu";

import type { IconType } from "react-icons";
import { FaGithub } from "react-icons/fa";


type Props = {
    theme: string;
    imgSrc: string;
    name: string;
    shortDesc: string;
    longDesc: string;
    techStack: string[];
    gitHubUrl?: string
    icon: IconType
}

export default function ProjectCard({ theme, imgSrc, name, shortDesc, longDesc, techStack, gitHubUrl, icon: Icon }: Props) {

    const themeClasses = {
        blue: "text-zinc-700 border-zinc-700 group-hover:border-blue-600 group-hover:text-blue-600",
        red: "text-zinc-700 border-zinc-700 group-hover:border-red-600 group-hover:text-red-600",
        purple: "text-zinc-700 border-zinc-700 group-hover:border-purple-600 group-hover:text-purple-600",
        green: "text-zinc-700 border-zinc-700 group-hover:border-green-600 group-hover:text-green-600"
    };

    return (
        <div className="group hover:scale-105 transition-all ease-in-out duration-100">
            <div className={`max-w-[28rem] border-2 font-mono rounded-lg py-2 px-4 flex flex-col justify-between gap-2 bg-black/70 h-full ${themeClasses[theme]}`}>
                <div className="flex justify-between items-center">
                    <div className="flex gap-4 items-center">
                        <div className="text-5xl"><Icon /></div>
                        <div>
                            <div className="text-xl font-bold">{name}</div>
                            <div className="text-zinc-400">{shortDesc}</div>
                        </div>
                    </div>

                    <div className={`px-1 border-2 rounded-lg text-lg ${themeClasses[theme]}`}>
                        LIVE
                    </div>
                </div>


                <div className="flex mt-2">
                    <div className={`px-2 pb-4 ${themeClasses[theme]}`}>
                        <div className="text-zinc-400">{longDesc}</div>
                    </div>
                    <img src={imgSrc} className={`h-[8rem] w-[12rem] border-2 
                        ${themeClasses[theme]} rounded-md`}> 
                    </img>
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

                <div className="flex gap-2 font-semibold items-center justify-between px-2">
                    <div>View Project -&gt; </div>
                    <a href={gitHubUrl} className="text-2xl"><FaGithub/></a>
                </div>
            </div>
        </div>
    )
}