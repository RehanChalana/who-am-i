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
        <div className="@container border-2 border-green-600 rounded-lg font-mono flex flex-col @lg:flex-row px-3 @sm:px-4 py-4 bg-black/50 items-center gap-4 min-w-0 h-full">
            {/* Text content - takes priority, shrinks image */}
            <div className="flex flex-col justify-center flex-1 min-w-0 w-full">
                <div className="text-green-600 font-semibold text-sm @2xl:text-base">&gt; hey there, I'm</div>
                <div className="text-zinc-300 mt-2 pl-2 @sm:pl-4 text-2xl @sm:text-3xl @2xl:text-4xl @4xl:text-5xl font-bold flex whitespace-nowrap">
                    <div>REHAN CHALANA</div>
                    <div className="text-green-600">_</div>
                </div>
                <div className="flex px-2 @sm:px-4 py-2 gap-2 font-semibold text-sm @2xl:text-base @4xl:text-lg flex-wrap">
                    <div className="text-green-600">Software Engineer</div>
                    <div className="text-zinc-400 hidden @lg:block">| Open Source Contributor</div>
                </div>
                <div className="text-zinc-500 flex gap-2 text-sm @2xl:text-base pl-2 @sm:pl-0">
                    <div className="text-green-600 shrink-0">&gt;</div>
                    <div>
                        Building scalable systems, exploring low level tech, and turning ideas into real-world impact.
                    </div>
                </div>
                <div className="flex text-gray-400 gap-2 @sm:gap-3 mt-4 pl-2 @sm:pl-4 flex-wrap">
                    <button
                        className="border-2 p-2 rounded-lg border-zinc-600
                        text-xs @sm:text-sm @4xl:text-base
                        hover:text-green-600 hover:border-green-600
                        hover:scale-105 transition-all duration-100 ease-in"
                        onClick={downloadResume}
                    >
                        &gt; Download Resume
                    </button>
                    <Link
                        to="/contact"
                        className="border-2 p-2 rounded-lg border-zinc-600
                        text-xs @sm:text-sm @4xl:text-base
                        hover:text-green-600 hover:border-green-600
                        hover:scale-105 transition-all duration-100 ease-in"
                    >
                        &gt; get in touch
                    </Link>
                </div>
            </div>

            {/* Astronaut image - fluid, hidden when the card is too narrow */}
            <div className="hidden @md:flex relative shrink-0 self-center items-center justify-center">
                <img
                    src={astro_computing}
                    alt="Astronaut computing"
                    width={512}
                    height={512}
                    loading="lazy"
                    decoding="async"
                    className="relative h-auto w-28 @[460px]:w-40 @[540px]:w-52 @[620px]:w-64 object-contain mix-blend-screen"
                />
            </div>
        </div>
    )
}
