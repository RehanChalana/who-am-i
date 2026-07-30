import type { IconType } from "react-icons";
import { FaGithub } from "react-icons/fa";
import { FiExternalLink } from "react-icons/fi";

type Props = {
    theme: string;
    imgSrc: string;
    name: string;
    shortDesc: string;
    longDesc: string;
    techStack: string[];
    gitHubUrl?: string;
    liveUrl?: string;
    status: string;
    icon: IconType;
};

const themeStyles: Record<string, {
    accent: string;
    badgeBorder: string;
    badgeBg: string;
    hoverBorder: string;
    hoverShadow: string;
    techHover: string;
    footerHover: string;
}> = {
    blue: {
        accent: "text-blue-500",
        badgeBorder: "border-blue-600 text-blue-400",
        badgeBg: "bg-blue-500/10",
        hoverBorder: "group-hover:border-blue-600",
        hoverShadow: "group-hover:shadow-blue-600/20",
        techHover: "group-hover:border-blue-700 group-hover:text-blue-400",
        footerHover: "group-hover:text-blue-500",
    },
    red: {
        accent: "text-red-500",
        badgeBorder: "border-red-600 text-red-400",
        badgeBg: "bg-red-500/10",
        hoverBorder: "group-hover:border-red-600",
        hoverShadow: "group-hover:shadow-red-600/20",
        techHover: "group-hover:border-red-700 group-hover:text-red-400",
        footerHover: "group-hover:text-red-500",
    },
    purple: {
        accent: "text-purple-500",
        badgeBorder: "border-purple-600 text-purple-400",
        badgeBg: "bg-purple-500/10",
        hoverBorder: "group-hover:border-purple-600",
        hoverShadow: "group-hover:shadow-purple-600/20",
        techHover: "group-hover:border-purple-700 group-hover:text-purple-400",
        footerHover: "group-hover:text-purple-500",
    },
    green: {
        accent: "text-green-500",
        badgeBorder: "border-green-600 text-green-400",
        badgeBg: "bg-green-500/10",
        hoverBorder: "group-hover:border-green-600",
        hoverShadow: "group-hover:shadow-green-600/20",
        techHover: "group-hover:border-green-700 group-hover:text-green-400",
        footerHover: "group-hover:text-green-500",
    },
};

export default function ProjectCard({ theme, imgSrc, name, shortDesc, longDesc, techStack, gitHubUrl, liveUrl, status, icon: Icon }: Props) {
    const s = themeStyles[theme] || themeStyles.green;

    return (
        <div className={`group font-mono rounded-lg bg-black/70 border-2 border-zinc-800
            ${s.hoverBorder} hover:shadow-lg ${s.hoverShadow}
            transition-all duration-200 ease-in-out hover:scale-[1.02]
            flex flex-col overflow-hidden w-full h-full`}
        >
            {/* Image banner */}
            <div className="relative overflow-hidden">
                <img
                    src={imgSrc}
                    alt={name}
                    className="w-full h-40 sm:h-44 object-cover opacity-70 group-hover:opacity-90
                        group-hover:scale-105 transition-all duration-300 ease-in-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

                {/* Status badge */}
                <div className={`absolute top-3 right-3 border text-xs font-bold px-2 py-0.5 rounded
                    ${s.badgeBorder} ${s.badgeBg} backdrop-blur-sm`}>
                    {status}
                </div>

                {/* Icon */}
                <div className={`absolute bottom-3 left-3 ${s.accent} text-3xl drop-shadow-lg`}>
                    <Icon />
                </div>
            </div>

            {/* Content */}
            <div className="flex flex-col flex-1 p-4 gap-3">
                <div>
                    <h3 className={`text-lg font-bold ${s.accent}`}>{name}</h3>
                    <div className="text-zinc-400 text-sm">{shortDesc}</div>
                </div>

                <p className="text-zinc-500 text-sm leading-relaxed flex-1">{longDesc}</p>

                {/* Tech stack */}
                <div className="flex flex-wrap gap-1.5">
                    {techStack.map((tech) => (
                        <span
                            key={tech}
                            className={`border border-zinc-700 text-zinc-400 text-xs font-semibold
                                px-2 py-0.5 rounded ${s.techHover} transition-colors duration-200`}
                        >
                            {tech}
                        </span>
                    ))}
                </div>

                {/* Footer */}
                <div className={`flex items-center justify-between pt-3 mt-auto
                    border-t border-zinc-800 ${s.hoverBorder} transition-colors duration-200`}>
                    <div className={`text-sm text-zinc-500 ${s.footerHover}
                        transition-colors duration-200 font-semibold`}>
                        View Project &gt;
                    </div>
                    <div className="flex gap-3">
                        {gitHubUrl && (
                            <a href={gitHubUrl} target="_blank" rel="noopener noreferrer"
                                className="text-xl text-zinc-500 hover:text-zinc-200 transition-colors duration-150">
                                <FaGithub />
                            </a>
                        )}
                        {liveUrl && (
                            <a href={liveUrl} target="_blank" rel="noopener noreferrer"
                                className="text-xl text-zinc-500 hover:text-zinc-200 transition-colors duration-150">
                                <FiExternalLink />
                            </a>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
