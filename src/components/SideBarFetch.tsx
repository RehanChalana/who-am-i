import asciiPlanet from "../assets/planet-ascii-2.png";
import { useState, useEffect, useRef } from "react";

export default function SideBarFetch() {
    const containerRef = useRef<HTMLDivElement>(null);
    const [showSystemInfo, setShowSystemInfo] = useState(true);
    const [imageSize, setImageSize] = useState(240); // Default size-60 = 240px

    useEffect(() => {
        const calculateLayout = () => {
            if (!containerRef.current) return;
            
            const container = containerRef.current;
            const availableHeight = container.clientHeight;
            
            const systemInfoHeight = 180; // Approximate height of system info section
            const minImageSize = 60; // Minimum image size
            const maxImageSize = 240; // Maximum image size (size-60)
            const padding = 16; // Some padding

            // Calculate how much space we have for the image
            const spaceForImageWithInfo = availableHeight - systemInfoHeight - padding;
            const spaceForImageWithoutInfo = availableHeight - padding;

            if (spaceForImageWithInfo >= minImageSize) {
                // Enough space for both system info and image
                setShowSystemInfo(true);
                setImageSize(Math.min(maxImageSize, Math.max(minImageSize, spaceForImageWithInfo)));
            } else if (spaceForImageWithoutInfo >= minImageSize) {
                // Hide system info, scale image to fit
                setShowSystemInfo(false);
                setImageSize(Math.min(maxImageSize, Math.max(minImageSize, spaceForImageWithoutInfo)));
            } else {
                // Very tight space - show minimum image only
                setShowSystemInfo(false);
                setImageSize(minImageSize);
            }
        };

        calculateLayout();
        window.addEventListener("resize", calculateLayout);
        
        // Recalculate after content loads
        const timeout = setTimeout(calculateLayout, 100);

        return () => {
            window.removeEventListener("resize", calculateLayout);
            clearTimeout(timeout);
        };
    }, []);

    return (
        <div ref={containerRef} className="flex-1 min-h-0 flex flex-col overflow-hidden">
            {showSystemInfo && (
                <>
                    <div className="px-4 py-2 text-xl text-green-500 font-mono flex-shrink-0">SYSTEM INFO</div>

                    <div className="flex px-4 gap-5 text-zinc-500 font-mono flex-shrink-0">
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
                </>
            )}
           
            <div className="flex-1 min-h-0 flex items-end justify-center p-2">
                <img 
                    src={asciiPlanet} 
                    style={{ width: imageSize, height: imageSize }}
                    className="object-contain"
                    alt="ASCII Planet"
                />
            </div>
        </div>
    )
}