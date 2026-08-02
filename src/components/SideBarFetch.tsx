import asciiPlanet from "../assets/planet-ascii-2.png";

export default function SideBarFetch() {
    return (
        <div>
            <div className="px-4 py-2 text-xl text-green-500 font-mono">SYSTEM INFO</div>

            <div className="flex px-4 gap-5 text-zinc-500 font-mono">
                <div className="font-semibold">
                    <div>Os</div>
                    <div>Kernel</div>
                    <div>Uptime</div>
                    <div>Shell</div>
                    <div className="border-b-2 border-green-800">Dev</div>
                </div>

                <div>
                    <div>Cos-Linux</div>
                    <div>2.22.69-cos1-1</div>
                    <div>7d 20h 22m</div>
                    <div>bash</div>
                    <div>rc22</div>
                </div>
            </div>
           
            <img src={asciiPlanet} className="size-60"/>
        </div>
    )
}