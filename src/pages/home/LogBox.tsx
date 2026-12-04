import { useEffect, useState } from "react";
import Log from "./Log";

type LogEntry = {
    type: string;
    message: string;
    time?: string;
};

const logs: LogEntry[] = [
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

const getTime = () => new Date().toLocaleTimeString().substring(0, 8);

export default function LogBox() {

    const [activeLogs, setActiveLogs] = useState<LogEntry[]>([
        { type: "OK", message: "Booting portfolio kernel", time: getTime() },
        { type: "INFO", message: "Rehan is on tea break", time: getTime() },
        { type: "OK", message: "portfolio modules reloaded", time: getTime() },
        { type: "WARN", message: "Rehan is feeling exhausted", time: getTime() },
        { type: "ERROR", message: "Rehan is sleeping", time: getTime() },
        { type: "OK", message: "Ready for incoming connections", time: getTime() },
        { type: "WARN", message: "Tea level critical", time: getTime() },
        { type: "OK", message: "Ready Let's code", time: getTime() },
        { type: "INFO", message: "All system's are operational", time: getTime() },
        { type: "WARN", message: "Rubber duck debugging initiated", time: getTime() },
        { type: "OK", message: "Connected to localhost:3000", time: getTime() },
    ]);


    useEffect(() => {
        const interval = setInterval(() => {
            const randomLog = logs[Math.floor(Math.random() * logs.length)];
            const newEntry: LogEntry = { ...randomLog, time: getTime() };

            setActiveLogs((prev) => {
                const updated = [...prev, newEntry];
                if (updated.length > 11) {
                    updated.shift();
                }
                return updated;
            });
        }, 1000);

        return () => clearInterval(interval);
    }, []);


    return (
        <div className="@container py-3 px-3 @2xl:py-4 @2xl:px-4 font-mono border-2 border-green-600 bg-black/70 rounded-lg min-w-0 overflow-hidden flex flex-col h-full">
            <div className="text-green-600 font-semibold text-sm @[440px]:text-base @[560px]:text-lg mb-2">&gt; logs.txt</div>
            <div className="flex-1 flex flex-col justify-center gap-0.5 @[560px]:gap-1">
                {activeLogs.map((log, index) => (
                    <Log key={index} time={log.time || ""} type={log.type as "INFO" | "OK" | "WARN" | "ERROR"} message={log.message} />
                ))}
            </div>
        </div>
    )
}
