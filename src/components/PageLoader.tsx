export default function PageLoader() {
    return (
        <div className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center gap-6 font-mono">
            {/* Neon ring spinner */}
            <div className="relative w-16 h-16">
                <div className="absolute inset-0 rounded-full border-2 border-green-900/30" />
                <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-green-500
                    animate-spin drop-shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
                <div className="absolute inset-2 rounded-full border-2 border-transparent border-b-green-400
                    animate-spin drop-shadow-[0_0_6px_rgba(74,222,128,0.4)]"
                    style={{ animationDirection: "reverse", animationDuration: "0.6s" }} />
            </div>

            {/* Terminal-style loading text */}
            <div className="text-green-500 text-sm tracking-wider animate-pulse">
                <span className="text-green-700">&gt;</span> loading<span className="animate-blink">_</span>
            </div>
        </div>
    );
}
