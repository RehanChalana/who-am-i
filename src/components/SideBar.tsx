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
        <div className="w-64 h-full border-2 border-green-900 rounded-lg bg-black hidden lg:flex lg:flex-col overflow-hidden">

            <div className="flex pt-6 pr-8 pb-4 justify-around items-center border-b-2 border-green-800 flex-shrink-0">
                <BsTerminal className="text-green-600 text-3xl" />
                <div className="font-mono text-green-500">rc@rehan-dev:~$</div>
            </div>

            <div className="p-4 text-xl text-green-500 font-mono flex-shrink-0">
                NAVIGATION
            </div>

            <div className="p-2 flex flex-col gap-4 border-b-2 border-green-800 flex-shrink-0">
                <SideBarTab 
                    icon={TbHome} 
                    label="/home" 
                    desc="whoami" 
                    focus={pathname === "/"}
                    href="/"
                />
                <SideBarTab 
                    icon={RiDashboardLine} 
                    label="/projects" 
                    focus={pathname === "/projects"} 
                    desc="things I've built" 
                    href="/projects"
                />
                <SideBarTab 
                    icon={TbArticle} 
                    label="/blog" 
                    focus={pathname.startsWith("/blog")} 
                    desc="cat thoughts.md" 
                    href="/blog"
                />
                <SideBarTab 
                    icon={LuBriefcase} 
                    label="/experience" 
                    focus={pathname === "/experience"} 
                    desc="my journey" 
                    href="/experience"
                />
                <SideBarTab 
                    icon={LuContact} 
                    label="/contact" 
                    focus={pathname === "/contact"} 
                    desc="mail --init" 
                    href="/contact"
                />
            </div>
            <SideBarFetch />

        </div>
    )
}
