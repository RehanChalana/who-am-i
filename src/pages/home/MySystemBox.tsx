import { FaLinux } from "react-icons/fa";
import { BsCpuFill, BsGpuCard, BsMemory } from "react-icons/bs";
import { MdMonitor, MdStorage } from "react-icons/md";
import { RiTerminalBoxFill } from "react-icons/ri";
import { SiArchlinux } from "react-icons/si";
import { PiMonitorBold } from "react-icons/pi";
import riceScreenshot from "../../assets/project-1.png";

const specs = [
    { label: "OS", value: "CachyOS x86_64", icon: SiArchlinux },
    { label: "Host", value: "Lenovo LOQ 15AHP10", icon: PiMonitorBold },
    { label: "Kernel", value: "Linux 7.1.4-1-cachyos", icon: FaLinux },
    { label: "DE", value: "KDE Plasma 6.7.3 (Wayland)", icon: MdMonitor },
    { label: "Shell", value: "bash 5.3.15", icon: RiTerminalBoxFill },
    { label: "CPU", value: "AMD Ryzen 7 250 (16) @ 5.13GHz", icon: BsCpuFill },
    { label: "GPU", value: "NVIDIA RTX 5060 Max-Q / Radeon 780M", icon: BsGpuCard },
    { label: "RAM", value: "24 GB DDR5", icon: BsMemory },
    { label: "Disk", value: "1 TB btrfs NVMe SSD", icon: MdStorage },
];

export default function MySystemBox() {
    return (
        <div className="@container border-2 border-green-600 bg-black/60 font-mono rounded-lg p-3 @2xl:p-4 min-w-0 flex flex-col h-full">
            <div className="text-green-600 font-semibold mb-2 @2xl:mb-3 text-sm @2xl:text-base">
                &gt; neofetch
            </div>

            <div className="flex flex-col @md:flex-row gap-3 @2xl:gap-4 flex-1 min-h-0">
                {/* Rice screenshot */}
                <div className="shrink-0 flex flex-col items-center justify-center gap-2 w-full max-w-[280px] self-center
                                @md:w-36 @md:max-w-none @md:self-auto @2xl:w-44 @[650px]:w-56 @[760px]:w-60">
                    <div className="border-2 border-green-800 rounded-lg overflow-hidden bg-black/80 w-full">
                        <img
                            src={riceScreenshot}
                            alt="Linux rice screenshot"
                            className="w-full h-auto object-cover"
                        />
                    </div>
                    <div className="flex gap-1">
                        {["bg-red-500", "bg-green-500", "bg-yellow-500", "bg-blue-500",
                          "bg-purple-500", "bg-cyan-500", "bg-white", "bg-zinc-500"].map((color) => (
                            <div key={color} className={`w-3 h-3 @sm:w-4 @sm:h-4 rounded-sm ${color}`} />
                        ))}
                    </div>
                </div>

                {/* Specs list */}
                <div className="flex-1 min-w-0 flex flex-col">
                    <div className="text-green-400 font-bold text-sm @2xl:text-base mb-1.5 @2xl:mb-2">
                        rc22@spark-machine
                    </div>
                    <div className="border-b border-green-800 mb-2" />

                    <div className="flex flex-col justify-evenly flex-1 py-1">
                        {specs.map((spec) => {
                            const Icon = spec.icon;
                            return (
                                <div key={spec.label} className="flex items-center gap-2 text-xs @sm:text-sm @2xl:text-base">
                                    <Icon className="text-green-600 shrink-0" />
                                    <span className="text-green-500 font-bold shrink-0">{spec.label}</span>
                                    <span className="text-zinc-500 shrink-0">~</span>
                                    <span className="text-zinc-400 truncate" title={spec.value}>{spec.value}</span>
                                </div>
                            );
                        })}
                    </div>

                    <div className="mt-2 @2xl:mt-3 pt-2 border-t border-green-800">
                        <div className="text-zinc-500 text-xs @2xl:text-sm">
                            <span className="text-green-600">display</span> ~ 2560x1440 @ 165Hz (16")
                        </div>
                        <div className="text-zinc-500 text-xs @2xl:text-sm">
                            <span className="text-green-600">locale</span> ~ en_US.UTF-8
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
