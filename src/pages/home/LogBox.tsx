import { useEffect, useState, type JSX } from "react";
import Log from "./Log";

const logs = [
    { type: "OK", message: "Booting portfolio kernel" },
    { type: "INFO", message: "Rehan is on tea break" },
    { type: "OK", message: "portfolio modules reloaded" },
    { type: "WARN", message: "Rehan is feeling exhausted" },
    { type: "ERROR", message: "Rehan is sleeping" },
    { type: "OK", message: "Ready for incoming connections" },
    { type: "WARN", message: "Tea level critical" },
    { type: "OK", message: "Ready Let's code" },
    { type: "INFO", message: "All system's are operational" },
    { type: "WARN", message: "Rubber duck debugging initiated" },
    { type: "OK", message: "Connected to localhost:3000" },
    { type: "INFO", message: "Fetching memes from prod" },
    { type: "WARN", message: "Keyboard smashing detected" },
    { type: "INFO", message: "Synchronizing braincells" },
    { type: "WARN", message: "Potential overengineering ahead" },
    { type: "OK", message: "Terminal aesthetics optimized" },
    { type: "INFO", message: "Rehan.exe running smoothly" },
    { type: "WARN", message: "Sleep service unreachable" },
    { type: "INFO", message: "Listening for late-night ideas" },
    { type: "OK", message: "Bug converted into feature" },
    { type: "INFO", message: "Initializing chaos engine" },
    { type: "WARN", message: "Git commit becoming emotional" },
    { type: "OK", message: "Portfolio reactor online" },
    { type: "INFO", message: "Pinging coffee servers" }
];

export default function LogBox() {

    const time = new Date();
    const timeFormated = time.toLocaleTimeString().substring(0, 8);

    const [activeLogs, setActiveLogs] = useState<Object[]>([
        { type: "OK", message: "Booting portfolio kernel", time: timeFormated },
        { type: "INFO", message: "Rehan is on tea break", time: timeFormated },
        { type: "OK", message: "portfolio modules reloaded", time: timeFormated },
        { type: "WARN", message: "Rehan is feeling exhausted", time: timeFormated },
        { type: "ERROR", message: "Rehan is sleeping", time: timeFormated },
        { type: "OK", message: "Ready for incoming connections", time: timeFormated },
        { type: "WARN", message: "Tea level critical", time: timeFormated },
        { type: "OK", message: "Ready Let's code", time: timeFormated },
        { type: "INFO", message: "All system's are operational", time: timeFormated },
        { type: "WARN", message: "Rubber duck debugging initiated", time: timeFormated },
        { type: "OK", message: "Connected to localhost:3000", time: timeFormated },
    ])


    useEffect(() => {
        const interval = setInterval(() => {
            const randomLog =
                logs[Math.floor(Math.random() * logs.length)];

            const time = new Date();
            const timeFormated = time.toLocaleTimeString().substring(0, 8);
            randomLog["time"] = timeFormated;
            setActiveLogs((prev) => {
                const updated = [...prev, randomLog];

                if (updated.length > 11) {
                    updated.shift();
                }

                return updated;
            });
        }, 1000);

        return () => clearInterval(interval);
    }, []);


    return (
        <div className="py-4 px-4 font-mono border-2 border-green-600 bg-black/70 rounded-lg min-w-0 overflow-hidden flex flex-col h-full">
            <div className="text-green-600 font-semibold text-sm lg:text-base mb-2">&gt; logs.txt</div>
            <div className="flex-1 flex flex-col justify-center gap-0.5">
                {activeLogs.map((log, index) => (
                    <Log key={index} time={log["time"]} type={log["type"]} message={log["message"]} />
                ))}
            </div>
        </div>
    )
}