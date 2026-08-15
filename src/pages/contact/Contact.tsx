import { useState } from "react";
import SideBar from "../../components/SideBar";
import TopBar from "../../components/TopBar";
import MobileNav from "../../components/MobileNav";
import spaceBackground from "../../assets/space-background1.png";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { BsTerminal } from "react-icons/bs";

const socials = [
    {
        name: "GitHub",
        handle: "@RehanChalana",
        url: "https://github.com/RehanChalana",
        icon: FaGithub,
        color: "hover:border-zinc-400 hover:text-zinc-200",
        iconColor: "text-zinc-400",
    },
    {
        name: "LinkedIn",
        handle: "rehan-chalana",
        url: "https://www.linkedin.com/in/rehan-chalana/",
        icon: FaLinkedin,
        color: "hover:border-blue-500 hover:text-blue-400",
        iconColor: "text-blue-500",
    },
    {
        name: "Email",
        handle: "rehanchalanaprsnl@gmail.com",
        url: "mailto:rehanchalanaprsnl@gmail.com",
        icon: FaEnvelope,
        color: "hover:border-red-500 hover:text-red-400",
        iconColor: "text-red-400",
    },
    {
        name: "LeetCode",
        handle: "rehan_chalana",
        url: "https://leetcode.com/u/rehan_chalana/",
        icon: SiLeetcode,
        color: "hover:border-yellow-500 hover:text-yellow-400",
        iconColor: "text-yellow-500",
    },
];

export default function Contact() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [sent, setSent] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const mailtoLink = `mailto:rehanchalanaprsnl@gmail.com?subject=Portfolio Contact from ${encodeURIComponent(name)}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`;
        window.open(mailtoLink, "_blank");
        setSent(true);
        setTimeout(() => setSent(false), 3000);
    };

    return (
        <div className="bg-black h-screen flex page-transition">
            <div className="hidden lg:block p-2 pr-0">
                <SideBar />
            </div>

            <div
                className="flex-1 bg-black overflow-auto pb-24 lg:pb-16 bg-space"
                style={{ '--space-bg': `url(${spaceBackground})` } as React.CSSProperties}
            >
                <TopBar />

                {/* Header */}
                <div className="font-mono px-4 sm:px-8 lg:px-12 py-4">
                    <div className="text-green-600 text-sm mb-2">&gt; mail --init</div>
                    <div className="text-green-500 text-3xl sm:text-4xl lg:text-5xl font-bold">
                        CONTACT<span className="text-zinc-500">_</span>
                    </div>
                    <div className="text-zinc-400 text-sm sm:text-base mt-2 max-w-2xl">
                        Got a project idea, want to collaborate, or just want to say hi? Let's connect.
                    </div>
                </div>

                <div className="px-4 sm:px-8 lg:px-12 pb-6">
                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                        {/* Contact Form */}
                        <div className="border-2 border-zinc-800 hover:border-green-600 rounded-lg bg-black/70 p-5 sm:p-6 font-mono transition-all duration-200">
                            <div className="flex items-center gap-2 mb-5">
                                <BsTerminal className="text-green-600" />
                                <span className="text-green-600 font-semibold text-sm">&gt; compose --new-message</span>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div>
                                    <label className="text-green-500 text-sm font-semibold block mb-1.5">
                                        name<span className="text-zinc-600">:</span>
                                    </label>
                                    <input
                                        type="text"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        required
                                        placeholder="John Doe"
                                        className="w-full bg-black/60 border-2 border-zinc-700 rounded-lg px-4 py-2.5
                                            text-zinc-300 text-sm placeholder-zinc-600
                                            focus:border-green-600 focus:outline-none transition-colors"
                                    />
                                </div>

                                <div>
                                    <label className="text-green-500 text-sm font-semibold block mb-1.5">
                                        email<span className="text-zinc-600">:</span>
                                    </label>
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                        placeholder="john@example.com"
                                        className="w-full bg-black/60 border-2 border-zinc-700 rounded-lg px-4 py-2.5
                                            text-zinc-300 text-sm placeholder-zinc-600
                                            focus:border-green-600 focus:outline-none transition-colors"
                                    />
                                </div>

                                <div>
                                    <label className="text-green-500 text-sm font-semibold block mb-1.5">
                                        message<span className="text-zinc-600">:</span>
                                    </label>
                                    <textarea
                                        value={message}
                                        onChange={(e) => setMessage(e.target.value)}
                                        required
                                        rows={5}
                                        placeholder="Hey, I'd love to work together on..."
                                        className="w-full bg-black/60 border-2 border-zinc-700 rounded-lg px-4 py-2.5
                                            text-zinc-300 text-sm placeholder-zinc-600 resize-none
                                            focus:border-green-600 focus:outline-none transition-colors"
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="w-full border-2 border-green-700 text-green-500 font-semibold
                                        py-2.5 rounded-lg text-sm
                                        hover:bg-green-600 hover:text-black hover:border-green-600
                                        transition-all duration-200 ease-in-out"
                                >
                                    {sent ? "✓ Opening mail client..." : "> send --message"}
                                </button>
                            </form>
                        </div>

                        {/* Socials + Info */}
                        <div className="flex flex-col gap-4">
                            {/* Social links */}
                            <div className="border-2 border-zinc-800 rounded-lg bg-black/70 p-5 font-mono">
                                <div className="flex items-center gap-2 mb-4">
                                    <BsTerminal className="text-green-600" />
                                    <span className="text-green-600 font-semibold text-sm">&gt; socials --list</span>
                                </div>

                                <div className="space-y-3">
                                    {socials.map((social) => {
                                        const Icon = social.icon;
                                        return (
                                            <a
                                                key={social.name}
                                                href={social.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className={`flex items-center gap-4 border-2 border-zinc-800
                                                    rounded-lg p-3 transition-all duration-200 group ${social.color}`}
                                            >
                                                <Icon className={`text-2xl ${social.iconColor} shrink-0`} />
                                                <div className="min-w-0">
                                                    <div className="text-zinc-300 font-semibold text-sm">
                                                        {social.name}
                                                    </div>
                                                    <div className="text-zinc-500 text-xs truncate">
                                                        {social.handle}
                                                    </div>
                                                </div>
                                            </a>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Quick info */}
                            <div className="border-2 border-zinc-800 rounded-lg bg-black/70 p-5 font-mono">
                                <div className="flex items-center gap-2 mb-4">
                                    <BsTerminal className="text-green-600" />
                                    <span className="text-green-600 font-semibold text-sm">&gt; whoami --contact</span>
                                </div>

                                <div className="space-y-3 text-sm">
                                    <div className="flex gap-3">
                                        <span className="text-green-600 shrink-0 w-20">location</span>
                                        <span className="text-zinc-500">~</span>
                                        <span className="text-zinc-400">India</span>
                                    </div>
                                    <div className="flex gap-3">
                                        <span className="text-green-600 shrink-0 w-20">timezone</span>
                                        <span className="text-zinc-500">~</span>
                                        <span className="text-zinc-400">IST (UTC+5:30)</span>
                                    </div>
                                    <div className="flex gap-3">
                                        <span className="text-green-600 shrink-0 w-20">status</span>
                                        <span className="text-zinc-500">~</span>
                                        <span className="text-green-400">Open to opportunities</span>
                                    </div>
                                    <div className="flex gap-3">
                                        <span className="text-green-600 shrink-0 w-20">response</span>
                                        <span className="text-zinc-500">~</span>
                                        <span className="text-zinc-400">Usually within 24h</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <MobileNav />
        </div>
    );
}
