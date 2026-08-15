import SideBar from "../../components/SideBar";
import TopBar from "../../components/TopBar";
import MobileNav from "../../components/MobileNav";
import spaceBackground from "../../assets/space-background1.png";
import { FaCalendarAlt, FaMapMarkerAlt, FaGraduationCap } from "react-icons/fa";
import { BsTerminal } from "react-icons/bs";

const experiences = [
    {
        role: "Software Engineer Intern",
        company: "Nielsen",
        location: "Bangalore, Karnataka",
        period: "Feb. 2026 – Present",
        techStack: ["Java", "Spring Boot", "React", "TypeScript"],
        highlights: [
            "Implemented on-demand production data retrieval for 40+ AWS-hosted testing environments by enhancing the RFAS and ReproductionAgentAWS applications.",
            "Integrated DevEnvManager with AWS Auto Scaling Groups to enable on-demand provisioning of testing environments, reducing AWS infrastructure costs by approximately ₹2.6 lakh per month.",
            "Contributed to the migration of Signals Admin from a legacy VB/.NET desktop application to a full-stack application using Spring Boot and Next.js by implementing production features across the backend and frontend.",
            "Developed and maintained unit and integration tests, achieving over 90% test coverage and ensuring reliable releases throughout the migration process.",
        ],
        theme: "blue",
    },
    {
        role: "Google Summer of Code 2025",
        company: "The JPF Team",
        location: "Remote",
        period: "Jun. 2025 – Sep. 2025",
        techStack: ["Java", "JVM", "Multi-threading", "Gradle"],
        highlights: [
            "Designed and implemented a sequential solver in Symbolic PathFinder (SPF), enabling coordinated execution of multiple constraint solvers (Z3, CVC3, Choco).",
            "Contributed 1600+ lines of code across 5+ pull requests, enhancing solver infrastructure, timer integration, real variable parsing, and witness generation.",
            "Improved SV-COMP reach-safety score from –679 to 438 (+160%), significantly boosting verification performance through solver portfolio optimization.",
        ],
        theme: "green",
    },
    {
        role: "Linux Foundation Mentorship (CNCF)",
        company: "Linux Foundation (LFX)",
        location: "Remote",
        period: "Aug. 2024 – Dec. 2024",
        techStack: ["Java", "IntelliJ Platform SDK", "KCL", "Plugin Development"],
        highlights: [
            "Selected for the Linux Foundation Mentorship (LFX) under CNCF to contribute to the KCL IntelliJ Plugin.",
            "Developed and improved IntelliJ plugin features using Java and the IntelliJ Platform SDK.",
            "Collaborated with maintainers through code reviews, milestone-based development, and production open source workflows.",
        ],
        theme: "orange",
    },
    {
        role: "Programming & DSA Lead",
        company: "Open Source Chandigarh",
        location: "Chandigarh, India",
        period: "May 2024 – May 2025",
        techStack: ["DSA", "Git", "GitHub", "Open Source"],
        highlights: [
            "Led the Programming & DSA vertical at Open Source Chandigarh.",
            "Organized 10+ technical workshops and coding events, mentoring students in DSA, Git/GitHub, and open source development.",
            "Impacted 2,400+ students through community initiatives and technical sessions.",
        ],
        theme: "yellow",
    },
];

const education = {
    institution: "Chitkara University",
    degree: "Bachelor of Engineering in Computer Science",
    cgpa: "9.7 CGPA",
    location: "Rajpura, Punjab",
    period: "Aug. 2023 – Present",
};

const themeColors: Record<string, {
    text: string; dot: string;
    cardClass: string;
}> = {
    blue: {
        text: "text-blue-400",
        dot: "bg-blue-500",
        cardClass: "border-zinc-800 hover:border-blue-600 hover:shadow-blue-600/10",
    },
    green: {
        text: "text-green-400",
        dot: "bg-green-500",
        cardClass: "border-zinc-800 hover:border-green-600 hover:shadow-green-600/10",
    },
    orange: {
        text: "text-orange-400",
        dot: "bg-orange-500",
        cardClass: "border-zinc-800 hover:border-orange-600 hover:shadow-orange-600/10",
    },
    yellow: {
        text: "text-yellow-400",
        dot: "bg-yellow-500",
        cardClass: "border-zinc-800 hover:border-yellow-600 hover:shadow-yellow-600/10",
    },
};

export default function Experience() {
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
                    <div className="text-green-600 text-sm mb-2">&gt; cat ~/experience</div>
                    <div className="text-green-500 text-3xl sm:text-4xl lg:text-5xl font-bold">
                        EXPERIENCE<span className="text-zinc-500">_</span>
                    </div>
                    <div className="text-zinc-400 text-sm sm:text-base mt-2 max-w-2xl">
                        My professional journey, education, and achievements so far.
                    </div>
                </div>

                <div className="px-4 sm:px-8 lg:px-12 pb-6">
                    {/* Timeline */}
                    <div className="relative">
                        {/* Vertical timeline line */}
                        <div className="absolute left-4 sm:left-6 top-0 bottom-0 w-px bg-green-900 hidden sm:block" />

                        {/* Work Experience Section */}
                        <div className="font-mono mb-6">
                            <div className="flex items-center gap-2 mb-4 ml-0 sm:ml-14">
                                <BsTerminal className="text-green-600" />
                                <span className="text-green-600 font-semibold text-sm">&gt; work --history</span>
                            </div>

                            <div className="space-y-4">
                                {experiences.map((exp) => {
                                    const colors = themeColors[exp.theme] || themeColors.green;
                                    return (
                                        <div key={exp.company} className="relative flex gap-4 sm:gap-6">
                                            {/* Timeline dot */}
                                            <div className="hidden sm:flex flex-col items-center shrink-0 w-8 sm:w-12 pt-6">
                                                <div className={`w-3 h-3 rounded-full ${colors.dot} ring-4 ring-black z-10`} />
                                            </div>

                                            {/* Card */}
                                            <div className={`flex-1 border-2 ${colors.cardClass}
                                                rounded-lg bg-black/70 p-4 sm:p-5 transition-all duration-200
                                                hover:shadow-lg font-mono group`}
                                            >
                                                {/* Header */}
                                                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                                                    <div>
                                                        <h3 className={`text-lg sm:text-xl font-bold ${colors.text}`}>
                                                            {exp.role}
                                                        </h3>
                                                        <div className="text-zinc-300 font-semibold text-sm sm:text-base">
                                                            {exp.company}
                                                        </div>
                                                    </div>
                                                    <div className="flex flex-col items-start sm:items-end gap-1 shrink-0">
                                                        <div className="flex items-center gap-1.5 text-zinc-500 text-xs">
                                                            <FaCalendarAlt className="text-green-700" />
                                                            {exp.period}
                                                        </div>
                                                        <div className="flex items-center gap-1.5 text-zinc-500 text-xs">
                                                            <FaMapMarkerAlt className="text-green-700" />
                                                            {exp.location}
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* Tech stack */}
                                                <div className="flex flex-wrap gap-1.5 mb-4">
                                                    {exp.techStack.map((tech) => (
                                                        <span
                                                            key={tech}
                                                            className={`border border-zinc-700 text-zinc-400 text-xs font-semibold
                                                                px-2 py-0.5 rounded transition-colors duration-200`}
                                                        >
                                                            {tech}
                                                        </span>
                                                    ))}
                                                </div>

                                                {/* Highlights */}
                                                <ul className="space-y-2">
                                                    {exp.highlights.map((point, i) => (
                                                        <li key={i} className="flex gap-2 text-sm text-zinc-400 leading-relaxed">
                                                            <span className="text-green-600 shrink-0 mt-0.5">▸</span>
                                                            <span>{point}</span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Education Section */}
                        <div className="font-mono mb-6">
                            <div className="flex items-center gap-2 mb-4 ml-0 sm:ml-14">
                                <FaGraduationCap className="text-green-600" />
                                <span className="text-green-600 font-semibold text-sm">&gt; education --show</span>
                            </div>

                            <div className="relative flex gap-4 sm:gap-6">
                                <div className="hidden sm:flex flex-col items-center shrink-0 w-8 sm:w-12 pt-6">
                                    <div className="w-3 h-3 rounded-full bg-purple-500 ring-4 ring-black z-10" />
                                </div>

                                <div className="flex-1 border-2 border-zinc-800 hover:border-purple-600
                                    rounded-lg bg-black/70 p-4 sm:p-5 transition-all duration-200
                                    hover:shadow-lg hover:shadow-purple-600/10 font-mono"
                                >
                                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-2">
                                        <div>
                                            <h3 className="text-lg sm:text-xl font-bold text-purple-400">
                                                {education.institution}
                                            </h3>
                                            <div className="text-zinc-300 font-semibold text-sm sm:text-base">
                                                {education.degree}
                                            </div>
                                        </div>
                                        <div className="flex flex-col items-start sm:items-end gap-1 shrink-0">
                                            <div className="flex items-center gap-1.5 text-zinc-500 text-xs">
                                                <FaCalendarAlt className="text-green-700" />
                                                {education.period}
                                            </div>
                                            <div className="flex items-center gap-1.5 text-zinc-500 text-xs">
                                                <FaMapMarkerAlt className="text-green-700" />
                                                {education.location}
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-2 mt-3">
                                        <span className="border border-purple-700 text-purple-400 bg-purple-500/10
                                            text-xs font-bold px-2.5 py-1 rounded">
                                            {education.cgpa}
                                        </span>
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
