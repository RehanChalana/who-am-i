import SideBar from "../../components/SideBar";
import TopBar from "../../components/TopBar";
import MobileNav from "../../components/MobileNav";
import spaceBackground from "../../assets/space-background1.png"
import ProjectCard from "./ProjectCard";
import { LuBrainCircuit } from "react-icons/lu";
import projectImg1 from "../../assets/project-1.png"

import {
    FaVideo,
    FaLock,
    FaBook,
    FaNetworkWired,
} from "react-icons/fa";

import {
    SiSpringboot,
    SiKubernetes,
    SiWebrtc,
} from "react-icons/si";

export default function Projects() {

    const projects = [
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
            gitHubUrl: "",
            status: "Complete",
            theme: "green",
        },
        {
            name: "Encrypted Chat",
            shortDesc: "End-to-End Encrypted Messaging",
            longDesc:
                "Secure real-time messaging application using asymmetric cryptography with RSA key exchange and AES message encryption.",
            icon: FaLock,
            imgSource: projectImg1,
            techStack: ["React", "Spring Boot", "PostgreSQL"],
            gitHubUrl: "",
            status: "Complete",
            theme: "red",
        },
        {
            name: "WebRTC Video Chat",
            shortDesc: "Real-Time Video Calling",
            longDesc:
                "Peer-to-peer video conferencing application with a custom signaling server, screen sharing, and multi-participant room support.",
            icon: FaVideo,
            imgSource: projectImg1,
            techStack: ["React", "WebRTC", "Node.js"],
            gitHubUrl: "",
            status: "Live",
            theme: "blue",
        },
        {
            name: "Packet Sniffer Dashboard",
            shortDesc: "Network Traffic Analyzer",
            longDesc:
                "Real-time packet capture and analysis tool with a live dashboard for monitoring network traffic, protocol breakdown, and anomaly detection.",
            icon: FaNetworkWired,
            imgSource: projectImg1,
            techStack: ["Go", "WebSockets", "Networking"],
            gitHubUrl: "",
            status: "In Progress",
            theme: "green",
        },
        {
            name: "AgileFlow",
            shortDesc: "Scrum Team Management System",
            longDesc:
                "Microservices-based Scrum management platform with sprint planning, backlog management, and real-time team collaboration features.",
            icon: SiKubernetes,
            imgSource: projectImg1,
            techStack: ["Spring Boot", "Kafka", "Redis", "Docker"],
            gitHubUrl: "",
            status: "In Progress",
            theme: "purple",
        },
        {
            name: "JPF Solver Portfolio",
            shortDesc: "GSoC 2025 Project",
            longDesc:
                "Parallel SMT solver execution framework for Symbolic PathFinder, enabling concurrent constraint solving with Z3 and portfolio strategies.",
            icon: LuBrainCircuit,
            imgSource: projectImg1,
            techStack: ["Java", "Z3", "Java PathFinder"],
            gitHubUrl: "",
            status: "GSoC 2025",
            theme: "blue",
        },
        {
            name: "P2P File Transfer",
            shortDesc: "Browser-Based File Sharing",
            longDesc:
                "Serverless peer-to-peer file transfer using WebRTC Data Channels with drag-and-drop UI, progress tracking, and no file size limits.",
            icon: SiWebrtc,
            imgSource: projectImg1,
            techStack: ["React", "WebRTC", "Node.js", "TypeScript"],
            gitHubUrl: "",
            status: "Complete",
            theme: "red",
        },
    ];

    return (
        <div className="bg-black h-screen flex">
            <div className="hidden lg:block p-2 pr-0">
                <SideBar />
            </div>

            <div className='flex-1 bg-cover bg-center bg-black overflow-auto pb-20 lg:pb-0'
                style={{ backgroundImage: `url(${spaceBackground})` }}>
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
