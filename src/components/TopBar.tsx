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
            console.log(time.toLocaleTimeString())
        }, 1000)

        return () => clearInterval(intervalId)

    }, [])

    return (
        <div className="p-4 flex font-mono items-center justify-between ">
            <div className="flex items-center flex-1 py-1">
                <img src={pfp} className="size-16 rounded-full"></img>

                <div className="px-2">
                    <div className="text-xl font-semibold text-zinc-300 flex gap-1 items-center">
                        <div>REHAN CHALANA</div>
                        <GoDotFill className="text-green-600" />
                    </div>
                    <div className="text-zinc-500 font-semibold hidden xl:block">Software Enginner | Open Source Contributor | Linux Administrator</div>
                </div>
            </div>

            <div className=" flex p-2 gap-5 hidden md:flex">
                <TopBarIcon url={githubUrl} icon={FaGithub} />
                <TopBarIcon url={linkedInUrl} icon={FaLinkedin} />
                <TopBarIcon url={leetcodeUrl} icon={SiLeetcode} />
                <TopBarIcon url={mailUrl} icon={IoMdMail} />

                <div className="ml-6 border-2 border-green-800 px-3 py-2 rounded-lg text-green-600 text-base font-semibold bg-black/50">
                    IST {time.toLocaleTimeString()}
                </div>
            </div>
        </div>
    )
}