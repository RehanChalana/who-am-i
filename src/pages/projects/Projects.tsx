import SideBar from "../../components/SideBar";
import TopBar from "../../components/TopBar";
import spaceBackground from "../../assets/space-background1.png"

export default function projects() {
    return (
        <div className="bg-black h-screen p-2 flex">
            <SideBar/>

            <div className='flex-1 bg-cover bg-center bg-black overflow-auto'
                style={{ backgroundImage: `url(${spaceBackground})` }}>
                <TopBar/>
                <div className="font-mono px-6 py-4 flex gap-[30rem] items-center">
                    {/* <div className="text-green-600 text-6xl font-semibold">PROJECTS_</div> */}
                    <div className="border-2 border-green-800 max-w-[26rem] p-2 rounded-lg bg-black/50">
                        <div className="text-green-600">&gt; cat projects.txt</div>
                        <div className="text-zinc-300">A collection of systems, applications and experiments built with curistory and lots of &lt;3.</div>
                    </div>
                </div>
            </div>
        </div>
    )
}