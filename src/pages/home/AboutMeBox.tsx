import { useEffect, useState } from "react";

const aboutItems = [
    { emoji: "🧙", text: "Hogwarts acceptance letter: still pending." },
    { emoji: "🐧", text: "Linux is home." },
    { emoji: "☄️", text: "Co-discovered Main Belt asteroid 2023 RO59." },
    { emoji: "🍵", text: "Tea > Coffee." },
    { emoji: "🎮", text: "Gaming is my reset button." },
];

function TypingHeader() {
    const fullText = "~$ cat ~/about_me";
    const [displayed, setDisplayed] = useState("");
    const [done, setDone] = useState(false);

    useEffect(() => {
        let i = 0;
        const interval = setInterval(() => {
            i++;
            setDisplayed(fullText.slice(0, i));
            if (i >= fullText.length) {
                clearInterval(interval);
                setDone(true);
            }
        }, 40);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="text-sm lg:text-base flex items-center gap-1.5 mb-2">
            <span className="text-green-600">&gt;</span>
            <span className="text-green-600">{displayed}</span>
            <span className={`text-green-500 ${done ? "animate-blink" : ""}`}>█</span>
        </div>
    );
}

export default function AboutMeBox() {
    return (
        <div className="border-2 border-green-600 bg-black/60 font-mono text-zinc-300 rounded-lg p-3 sm:p-4 min-w-0 flex flex-col h-full">
            <TypingHeader />

            <div className="flex-1 flex flex-col justify-center gap-1.5">
                {aboutItems.map((item) => (
                    <div
                        key={item.text}
                        className="flex items-center gap-2.5 px-2.5 py-2 rounded border border-zinc-800/80
                            hover:border-green-500/60 hover:shadow-green-500/10
                            hover:-translate-y-0.5 hover:shadow-md
                            transition-all duration-200 ease-in-out cursor-default group"
                    >
                        <span className="text-xl shrink-0 w-6 flex justify-center
                            group-hover:scale-110 transition-transform duration-200">
                            {item.emoji}
                        </span>
                        <span className="text-sm sm:text-base leading-snug text-zinc-400
                            transition-colors duration-200">
                            {item.text}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
}