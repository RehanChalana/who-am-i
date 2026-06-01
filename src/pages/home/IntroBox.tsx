import astro_computing from "../../assets/astro-computing-1.png"

const downloadResume = () => {
    const a = document.createElement("a");
    a.href = "/resume.pdf";
    a.download = "resume.pdf";
    a.click();
}

export default function IntroBox() {
    return (
        <div className="border-2 border-green-600 rounded-lg font-mono flex px-4 py-2 bg-black/50 items-center grow">
            <div className="flex flex-col">
                <div className="text-green-600 text-lg font-semibold">&gt; hey there, I'm</div>
                <div className="text-zinc-300 mt-2 pl-5 text-5xl font-bold flex">
                    <div>REHAN CHALANA</div>
                    <div className="text-green-600">_</div>
                </div>
                <div className="flex px-5 py-2 gap-2 font-semibold text-xl flex flex-wrap">
                    <div className="text-green-600">Software Enginner </div>
                    <div className="text-zinc-400">| Open Source Contributor</div>
                </div>
                <div className="text-zinc-500 flex gap-2 text-lg">
                    <div className="text-green-600">&gt; </div>
                    Building scalable systems,<br/> exploring low level tech,<br/> and turning ideas into<br/> real-world impact.
                </div>
                <div className="flex text-gray-400 gap-4 mt-4 pl-5">
                    <button className="border-2 p-2 rounded-lg border-zinc-600 
                    hover:text-green-600 hover:border-green-600 hover:text-lg
                    hover:scale-103 transition-all duration-100 ease-in " onClick={downloadResume}>
                        &gt; Download Resume
                    </button>
                    <button className="border-2 p-2 rounded-lg border-zinc-600
                     hover:text-green-600 hover:border-green-600 hover:text-lg
                     hover:scale-103 transition-all duration-100 ease-in">
                        &gt; get in touch
                    </button>
                </div>
            </div>

            <img src={astro_computing} className="h-96 hidden lg:block"/>
        </div>
    )
}