import { useLocation } from "react-router-dom";
import { BsTerminal } from "react-icons/bs";
import { TbHome } from "react-icons/tb";
import SideBarTab from "./SideBarTab";
import { RiDashboardLine } from "react-icons/ri";
import { LuBriefcase } from "react-icons/lu";
import { LuContact } from "react-icons/lu";
import { TbArticle } from "react-icons/tb";
import SideBarFetch from "./SideBarFetch";

export default function SideBar() {
    const { pathname } = useLocation();

    return (
        <div className="w-20 xl:w-64 h-full border-2 border-green-900 rounded-lg bg-black hidden lg:flex lg:flex-col overflow-hidden">

            <div className="flex pt-6 px-2 xl:pr-8 pb-4 justify-center xl:justify-around items-center border-b-2 border-green-800 flex-shrink-0">
                <BsTerminal className="text-green-600 text-3xl shrink-0" />
                <div className="font-mono text-green-500 hidden xl:block">rc@rehan-dev:~$</div>
            </div>

            <div className="p-4 text-xl text-green-500 font-mono flex-shrink-0 hidden xl:block">
                NAVIGATION
            </div>

            <div className="p-2 flex flex-col gap-2 xl:gap-4 border-b-2 border-green-800 flex-shrink-0">
                <SideBarTab 
                    icon={TbHome} 
                    label="/home" 
                    shortLabel="Home"
                    desc="whoami" 
                    focus={pathname === "/"}
                    href="/"
                />
                <SideBarTab 
                    icon={RiDashboardLine} 
                    label="/projects" 
                    shortLabel="Projects"
                    focus={pathname === "/projects"} 
                    desc="things I've built" 
                    href="/projects"
                />
                <SideBarTab 
                    icon={TbArticle} 
                    label="/blog" 
                    shortLabel="Blog"
                    focus={pathname.startsWith("/blog")} 
                    desc="cat thoughts.md" 
                    href="/blog"
                />
                <SideBarTab 
                    icon={LuBriefcase} 
                    label="/experience" 
                    shortLabel="Work"
                    focus={pathname === "/experience"} 
                    desc="my journey" 
                    href="/experience"
                />
                <SideBarTab 
                    icon={LuContact} 
                    label="/contact" 
                    shortLabel="Contact"
                    focus={pathname === "/contact"} 
                    desc="mail --init" 
                    href="/contact"
                />
            </div>
            <SideBarFetch />

        </div>
    )
}
