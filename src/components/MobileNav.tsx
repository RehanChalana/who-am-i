import { Link, useLocation } from "react-router-dom";
import { TbHome, TbArticle } from "react-icons/tb";
import { RiDashboardLine } from "react-icons/ri";
import { LuBriefcase, LuContact } from "react-icons/lu";

const navItems = [
    { icon: TbHome, label: "Home", href: "/" },
    { icon: RiDashboardLine, label: "Projects", href: "/projects" },
    { icon: TbArticle, label: "Blog", href: "/blog" },
    { icon: LuBriefcase, label: "Work", href: "/experience" },
    { icon: LuContact, label: "Contact", href: "/contact" },
];

export default function MobileNav() {
    const { pathname } = useLocation();

    return (
        <nav className="fixed bottom-0 left-0 right-0 z-50 bg-black/95 border-t-2 border-green-800 backdrop-blur-sm lg:hidden">
            <div className="flex justify-around items-center h-16 px-2">
                {navItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = item.href === "/"
                        ? pathname === "/"
                        : pathname.startsWith(item.href);
                    return (
                        <Link
                            key={item.label}
                            to={item.href}
                            className={`flex flex-col items-center justify-center gap-0.5 px-2 py-1 rounded-lg
                                transition-all duration-150 ease-in-out min-w-[3.5rem]
                                ${isActive
                                    ? "text-green-500"
                                    : "text-zinc-500 hover:text-green-600"
                                }`}
                        >
                            <Icon className="text-xl" />
                            <span className="text-[0.6rem] font-mono font-semibold leading-tight">
                                {item.label}
                            </span>
                        </Link>
                    );
                })}
            </div>
        </nav>
    );
}
