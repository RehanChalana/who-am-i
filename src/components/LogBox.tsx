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
    const timeFormated = time.getHours() + ":" + time.getMinutes() + ":" + time.getSeconds();

    const [activeLogs, setActiveLogs] = useState<Object[]>([
        { type: "OK", message: "Booting portfolio kernel", time : timeFormated },
        { type: "INFO", message: "Rehan is on tea break" , time : timeFormated  },
        { type: "OK", message: "portfolio modules reloaded", time : timeFormated  },
        { type: "WARN", message: "Rehan is feeling exhausted", time : timeFormated  },
        { type: "ERROR", message: "Rehan is sleeping", time : timeFormated  },
        { type: "OK", message: "Ready for incoming connections", time : timeFormated  },
        { type: "WARN", message: "Tea level critical", time : timeFormated  },
        { type: "OK", message: "Ready Let's code", time : timeFormated  },
    ])


    useEffect(() => {
        const interval = setInterval(() => {
            const randomLog =
                logs[Math.floor(Math.random() * logs.length)];

            const time = new Date();
            const timeFormated = time.getHours() + ":" + time.getMinutes() + ":" + time.getSeconds();
            randomLog["time"] = timeFormated;
            setActiveLogs((prev) => {
                const updated = [...prev, randomLog];

                if (updated.length > 10) {
                    updated.shift();
                }

                return updated;
            });
        }, 1000);

        return () => clearInterval(interval);
    }, []);


    return (
        <div className="p-4 font-mono border-2 border-green-600 bg-black/70 gap-2 rounded-lg flex-1">
            <div className="text-green-600">&gt; logs.txt</div>
            {activeLogs.map((log, index) => (
                <Log time={log["time"]} type={log["type"]} message={log["message"]}/>
            ))}
        </div>
    )
}