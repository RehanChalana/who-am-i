import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const githubUrl = "https://github.com/RehanChalana";
const linkedInUrl = "https://www.linkedin.com/in/rehan-chalana/";

function TypingHeader() {
    const fullText = "whoami --brief";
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
        <div className="text-sm @2xl:text-base flex items-center gap-1.5 mb-3">
            <span className="text-green-600">&gt;</span>
            <span className="text-green-600">{displayed}</span>
            <span className={`text-green-500 ${done ? "animate-blink" : ""}`}>█</span>
        </div>
    );
}

export default function AboutMeBox() {
    return (
        <div className="@container border-2 border-green-600 bg-black/60 font-mono text-zinc-300 rounded-lg p-3 @2xl:p-4 min-w-0 flex flex-col h-full">
            <TypingHeader />

            <p className="text-sm @2xl:text-base leading-relaxed text-zinc-400">
                Software engineer in India. I build backend systems and low-level tools.
            </p>

            <dl className="mt-4 flex-1 grid grid-cols-[auto_auto_1fr] content-center gap-x-2 gap-y-2 text-sm @2xl:text-base">
                <dt className="text-green-600 font-semibold">currently</dt>
                <dd className="text-zinc-600">~</dd>
                <dd className="text-zinc-300 min-w-0">SWE intern @ Nielsen</dd>

                <dt className="text-green-600 font-semibold">previously</dt>
                <dd className="text-zinc-600">~</dd>
                <dd className="text-zinc-300 min-w-0">GSoC '25 @ The JPF Team · LFX '24 @ CNCF</dd>

                <dt className="text-green-600 font-semibold">education</dt>
                <dd className="text-zinc-600">~</dd>
                <dd className="text-zinc-300 min-w-0">B.E. CSE, Chitkara University</dd>

                <dt className="text-green-600 font-semibold">elsewhere</dt>
                <dd className="text-zinc-600">~</dd>
                <dd className="flex flex-wrap gap-x-2 gap-y-1 min-w-0">
                    <a href={githubUrl} target="_blank" rel="noopener noreferrer" className="text-green-500 hover:text-green-400 underline underline-offset-2">github</a>
                    <span className="text-zinc-700">·</span>
                    <a href={linkedInUrl} target="_blank" rel="noopener noreferrer" className="text-green-500 hover:text-green-400 underline underline-offset-2">linkedin</a>
                    <span className="text-zinc-700">·</span>
                    <Link to="/blog" className="text-green-500 hover:text-green-400 underline underline-offset-2">blog</Link>
                    <span className="text-zinc-700">·</span>
                    <a href="/resume.pdf" download className="text-green-500 hover:text-green-400 underline underline-offset-2">resume</a>
                </dd>

                <dt className="text-green-600 font-semibold">fun fact</dt>
                <dd className="text-zinc-600">~</dd>
                <dd className="text-zinc-400 min-w-0">
                    The Room of Requirement is just a well-configured Linux setup.
                </dd>
            </dl>
        </div>
    );
}
