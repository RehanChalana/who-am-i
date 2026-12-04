import pfp from "../assets/profile.webp";
import { FaGithub } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { IoMdMail } from "react-icons/io";
import { SiLeetcode } from "react-icons/si";
import TopBarIcon from "./TopBarIcon";
import { GoDotFill } from "react-icons/go";
import { useEffect, useState } from "react";

const githubUrl = "https://github.com/RehanChalana";
const linkedInUrl = "https://www.linkedin.com/in/rehan-chalana/";
const mailUrl = "mailto:rehanchalanaprsnl@gmail.com";
const leetcodeUrl = "https://leetcode.com/u/rehan_chalana/";

export default function TopBar() {

    const [time, setTime] = useState(new Date());

    useEffect(() => {
        const intervalId = setInterval(() => {
            setTime(new Date());
        }, 1000)

        return () => clearInterval(intervalId)

    }, [])

    return (
        <div className="p-3 @2xl:p-4 flex font-mono items-center justify-between gap-3 @container">
            <div className="flex items-center gap-2 @2xl:gap-3 min-w-0 flex-1 py-1">
                <img src={pfp} alt="Rehan Chalana" className="size-12 @xl:size-16 rounded-full shrink-0"></img>

                <div className="min-w-0">
                    <div className="text-base @xl:text-xl font-semibold text-zinc-300 flex gap-1 items-center">
                        <span className="truncate">REHAN CHALANA</span>
                        <GoDotFill className="text-green-600 shrink-0" />
                    </div>
                    <div className="text-zinc-500 font-semibold text-sm hidden @3xl:block truncate">
                        Software Engineer | Open Source Contributor | Linux Administrator
                    </div>
                </div>
            </div>

            <div className="flex items-center gap-2 @2xl:gap-3 shrink-0">
                <div className="hidden @lg:flex gap-2 @2xl:gap-4">
                    <TopBarIcon url={githubUrl} icon={FaGithub} />
                    <TopBarIcon url={linkedInUrl} icon={FaLinkedin} />
                    <TopBarIcon url={leetcodeUrl} icon={SiLeetcode} />
                    <TopBarIcon url={mailUrl} icon={IoMdMail} />
                </div>

                <div className="hidden @5xl:block border-2 border-green-800 px-3 py-2 rounded-lg text-green-600 text-sm @2xl:text-base font-semibold bg-black/50 whitespace-nowrap">
                    IST {time.toLocaleTimeString()}
                </div>
            </div>
        </div>
    )
}
