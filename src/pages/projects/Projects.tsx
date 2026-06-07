import SideBar from "../../components/SideBar";
import TopBar from "../../components/TopBar";
import spaceBackground from "../../assets/space-background1.png"
import ProjectCard from "./ProjectCard";
import { LuBrainCircuit } from "react-icons/lu";
import projectImg1 from "../../assets/project-1.png"

import {
    FaGithub,
    FaVideo,
    FaLock,
    FaBook,
    FaNetworkWired,
} from "react-icons/fa";

import {
    SiSpringboot,
    SiKubernetes,
    SiWebrtc,
    SiGo,
} from "react-icons/si";

export default function projects() {

    const projects = [
        {
            name: "AniSekai",
            shortDesc: "Anime Streaming Platform",
            longDesc:
                "Full-stack anime streaming platform featuring a Spring Boot REST API and PostgreSQL database.",
            icon: SiSpringboot,
            imgSource: projectImg1,
            techStack: ["Spring Boot", "PostgreSQL", "Java"],
            gitHubUrl: "",
        },
        {
            name: "Library Management API",
            shortDesc: "RESTful Library Backend",
            longDesc:
                "Robust REST API for managing library resources with testing and API documentation.",
            icon: FaBook,
            imgSource: projectImg1,
            techStack: ["Spring Boot", "PostgreSQL", "JUnit 5"],
            gitHubUrl: "",
        },
        {
            name: "Encrypted Chat",
            shortDesc: "End-to-End Encrypted Messaging",
            longDesc:
                "Secure messaging application using asymmetric cryptography.",
            icon: FaLock,
            imgSource: projectImg1,
            techStack: ["React", "Spring Boot", "PostgreSQL"],
            gitHubUrl: "",
        },
        {
            name: "WebRTC Video Chat",
            shortDesc: "Real-Time Video Calling",
            longDesc:
                "Video conferencing application with a custom signaling server.",
            icon: FaVideo,
            imgSource: projectImg1,
            techStack: ["React", "WebRTC", "Node.js"],
            gitHubUrl: "",
        },
        {
            name: "Packet Sniffer Dashboard",
            shortDesc: "Network Traffic Analyzer",
            longDesc:
                "Packet capture and analysis tool with a real-time dashboard.",
            icon: FaNetworkWired,
            imgSource: projectImg1,
            techStack: ["Go", "WebSockets", "Networking"],
            gitHubUrl: "",
        },
        {
            name: "AgileFlow",
            shortDesc: "Scrum Team Management System",
            longDesc:
                "Microservices-based Scrum management platform.",
            icon: SiKubernetes,
            imgSource: projectImg1,
            techStack: [
                "Spring Boot",
                "Kafka",
                "Redis",
                "Docker",
                "Kubernetes",
            ],
            gitHubUrl: "",
        },
        {
            name: "Symbolic PathFinder Solver Portfolio",
            shortDesc: "GSoC 2025 Project",
            longDesc:
                "Parallel SMT solver execution for Symbolic PathFinder.",
            icon: LuBrainCircuit,
            imgSource: projectImg1,
            techStack: ["Java", "Z3", "Java PathFinder"],
            gitHubUrl: "",
        },
        {
            name: "P2P File Transfer",
            shortDesc: "Browser-Based File Sharing",
            longDesc:
                "Peer-to-peer file transfer using WebRTC Data Channels.",
            icon: SiWebrtc,
            imgSource: projectImg1,
            techStack: ["React", "WebRTC", "Node.js", "TypeScript"],
            gitHubUrl: "",
        },
    ];
    
    return (
        <div className="bg-black h-screen p-2 flex">
            <SideBar />

            <div className='flex-1 bg-cover bg-center bg-black overflow-auto'
                style={{ backgroundImage: `url(${spaceBackground})` }}>
                <TopBar />
                <div className="font-mono px-12 py-4 flex gap-[25rem] items-center">
                    <div className="text-purple-700 text-6xl font-semibold ml-2">PROJECTS_</div>
                    <div className="border-2 border-purple-800 max-w-[26rem] p-2 rounded-lg bg-black/50">
                        <div className="text-purple-600">&gt; cat projects.txt</div>
                        <div className="text-zinc-300">A collection of systems, applications and experiments built with curistory and lots of &lt;3.</div>
                    </div>
                </div>

                <div className="flex px-12 gap-6 flex-wrap">
                    {projects.map((proj, key) => (
                        <ProjectCard name={proj.name} shortDesc={proj.shortDesc} longDesc={proj.longDesc}
                        icon={proj.icon} gitHubUrl={proj.gitHubUrl} imgSrc={proj.imgSource} techStack={proj.techStack}
                        theme={RandomTheme()}/>
                    ))}
                </div>
            </div>
        </div>
    )

}

function RandomTheme() : string {
    const themes = ["blue", "red", "purple", "green"];
    return themes[Math.floor(Math.random() * themes.length)];
}