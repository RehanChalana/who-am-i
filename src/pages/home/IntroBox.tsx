import { Link } from "react-router-dom"
import astro_computing from "../../assets/astro-computing-1.png"

const downloadResume = () => {
    const a = document.createElement("a");
    a.href = "/resume.pdf";
    a.download = "resume.pdf";
    a.click();
}

export default function IntroBox() {
    return (
        <div className="border-2 border-green-600 rounded-lg font-mono flex flex-col sm:flex-row px-4 py-4 bg-black/50 items-center gap-4 min-w-0 h-full">
            {/* Text content - takes priority, shrinks image */}
            <div className="flex flex-col justify-center flex-1 min-w-0 w-full sm:w-auto">
                <div className="text-green-600 font-semibold text-sm md:text-lg">&gt; hey there, I'm</div>
                <div className="text-zinc-300 mt-2 pl-3 sm:pl-5 text-2xl md:text-3xl xl:text-4xl 2xl:text-5xl font-bold flex whitespace-nowrap">
                    <div>REHAN CHALANA</div>
                    <div className="text-green-600">_</div>
                </div>
                <div className="flex px-3 sm:px-5 py-2 gap-2 font-semibold text-sm lg:text-base xl:text-lg flex-wrap">
                    <div className="text-green-600 truncate">Software Engineer</div>
                    <div className="text-zinc-400 hidden xl:block truncate">| Open Source Contributor</div>
                </div>
                <div className="text-zinc-500 flex gap-2 text-sm md:text-base pl-3 sm:pl-0">
                    <div className="text-green-600 shrink-0">&gt;</div>
                    <div>
                        Building scalable systems, exploring low level tech, and turning ideas into real-world impact.
                    </div>
                </div>
                <div className="flex text-gray-400 gap-3 mt-4 pl-3 sm:pl-5 flex-wrap">
                    <button
                        className="border-2 p-2 rounded-lg border-zinc-600
                        text-xs sm:text-sm lg:text-base
                        hover:text-green-600 hover:border-green-600
                        hover:scale-105 transition-all duration-100 ease-in"
                        onClick={downloadResume}
                    >
                        &gt; Download Resume
                    </button>
                    <Link
                        to="/contact"
                        className="border-2 p-2 rounded-lg border-zinc-600
                        text-xs sm:text-sm lg:text-base
                        hover:text-green-600 hover:border-green-600
                        hover:scale-105 transition-all duration-100 ease-in"
                    >
                        &gt; get in touch
                    </Link>
                </div>
            </div>

            {/* Astronaut image - fluid, hidden on very small screens */}
            <img
                src={astro_computing}
                alt="Astronaut computing"
                className="hidden sm:block w-32 md:w-40 lg:w-48 xl:w-56 2xl:w-72 h-auto object-contain shrink-0"
            />
        </div>
    )
}