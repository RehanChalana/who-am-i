import SideBar from "../../components/SideBar";
import TopBar from "../../components/TopBar";
import MobileNav from "../../components/MobileNav";
import spaceBackground from "../../assets/space-background1.png"
import ProjectCard from "./ProjectCard";
import { LuBrainCircuit } from "react-icons/lu";
import projectImg1 from "../../assets/project-1.png"

import {
    FaBook,
    FaGamepad,
} from "react-icons/fa";

import {
    SiSpringboot,
    SiIntellijidea,
} from "react-icons/si";

export default function Projects() {

    const projects = [
        {
            name: "Octoman",
            shortDesc: "CHIP-8 Emulator",
            longDesc:
                "CHIP-8 emulator in Go implementing the complete virtual machine, including 35 instructions, timers, stack, memory, keyboard input, and graphics rendering with a modular fetch-decode-execute pipeline. 90%+ test coverage and cross-platform binaries.",
            icon: FaGamepad,
            imgSource: projectImg1,
            techStack: ["Go", "Ebiten"],
            gitHubUrl: "https://github.com/RehanChalana/octoman",
            status: "Live",
            theme: "green",
        },
        {
            name: "JPF Solver Portfolio",
            shortDesc: "GSoC 2025 Project",
            longDesc:
                "Sequential solver for Symbolic PathFinder enabling coordinated execution of multiple constraint solvers (Z3, CVC3, Choco). Improved SV-COMP reach-safety score from -679 to 438 (+160%) through solver portfolio optimization. 1600+ lines across 5+ PRs.",
            icon: LuBrainCircuit,
            imgSource: projectImg1,
            techStack: ["Java", "Z3", "Java PathFinder", "Multi-threading"],
            gitHubUrl: "https://gist.github.com/RehanChalana/491ca00aa5631dc3a66b15b3d4058650",
            status: "GSoC 2025",
            theme: "blue",
        },
        {
            name: "KCL IntelliJ Plugin",
            shortDesc: "LFX Mentorship / CNCF",
            longDesc:
                "Contributed to the open-source KCL IntelliJ Plugin under the Linux Foundation Mentorship Program (CNCF). Integrated LSP4IJ, replacing the proprietary LSP implementation and enabling IntelliJ Community Edition compatibility. Delivered the v0.4.0 release.",
            icon: SiIntellijidea,
            imgSource: projectImg1,
            techStack: ["Java", "IntelliJ Platform", "LSP4IJ", "Gradle"],
            gitHubUrl: "https://github.com/kcl-lang/intellij-kcl/commit/a74467ec6d02b29202d1e0c5fd043c3eeefbdff7",
            status: "Complete",
            theme: "purple",
        },
        {
            name: "AniSekai",
            shortDesc: "Anime Streaming Platform",
            longDesc:
                "Full-stack anime streaming platform featuring a Spring Boot REST API and PostgreSQL database with user authentication, watchlists, and episode tracking.",
            icon: SiSpringboot,
            imgSource: projectImg1,
            techStack: ["Spring Boot", "PostgreSQL", "Java"],
            gitHubUrl: "",
            status: "Live",
            theme: "purple",
        },
        {
            name: "Library Management API",
            shortDesc: "RESTful Library Backend",
            longDesc:
                "Robust REST API for managing library resources with comprehensive testing, Swagger API documentation, and role-based access control.",
            icon: FaBook,
            imgSource: projectImg1,
            techStack: ["Spring Boot", "PostgreSQL", "JUnit 5"],
            gitHubUrl: "https://github.com/RehanChalana/library-management-system",
            status: "Complete",
            theme: "green",
        },
    ];

    return (
        <div className="bg-black h-screen flex page-transition">
            <div className="hidden lg:block p-2 pr-0">
                <SideBar />
            </div>

            <div className='flex-1 bg-black overflow-auto pb-20 lg:pb-0 bg-space'
                style={{ '--space-bg': `url(${spaceBackground})` } as React.CSSProperties}>
                <TopBar />

                <div className="font-mono px-4 sm:px-8 lg:px-12 py-4">
                    <div className="text-green-600 text-sm mb-2">&gt; ls ~/projects</div>
                    <div className="text-green-500 text-3xl sm:text-4xl lg:text-5xl font-bold">
                        PROJECTS<span className="text-zinc-500">_</span>
                    </div>
                    <div className="text-zinc-400 text-sm sm:text-base mt-2 max-w-2xl">
                        A collection of systems, applications and experiments built with curiosity and lots of &lt;3.
                    </div>
                </div>

                <div className="px-4 sm:px-8 lg:px-12 pb-6 grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-4">
                    {projects.map((proj) => (
                        <ProjectCard
                            key={proj.name}
                            name={proj.name}
                            shortDesc={proj.shortDesc}
                            longDesc={proj.longDesc}
                            icon={proj.icon}
                            gitHubUrl={proj.gitHubUrl}
                            imgSrc={proj.imgSource}
                            techStack={proj.techStack}
                            status={proj.status}
                            theme={proj.theme}
                        />
                    ))}
                </div>
            </div>

            <MobileNav />
        </div>
    )
}
