import { useEffect, useState, type JSX } from "react";
import Log from "./Log";

const logs = [
    <Log type="OK" message="Booting portfolio kernel" />,
    <Log type="INFO" message="Rehan is on tea break" />,
    <Log type="OK" message="portfolio modules reloaded" />,
    <Log type="WARN" message="Rehan is feeling exhausted" />,
    <Log type="ERROR" message="Rehan is sleeping" />,
    <Log type="OK" message="Ready for incoming connections" />,
    <Log type="WARN" message="Tea level critical" />,
    <Log type="OK" message="Ready Let's code" />,
    <Log type="INFO" message="All system's are operational" />,
    <Log type="WARN" message="Rubber duck debugging initiated" />,
    <Log type="OK" message="Connected to localhost:3000" />,
    <Log type="INFO" message="Fetching memes from prod" />,
    <Log type="WARN" message="Keyboard smashing detected" />,
    <Log type="INFO" message="Synchronizing braincells" />,
    <Log type="WARN" message="Potential overengineering ahead" />,
    <Log type="OK" message="Terminal aesthetics optimized" />,
    <Log type="INFO" message="Rehan.exe running smoothly" />,
    <Log type="WARN" message="Sleep service unreachable" />,
    <Log type="INFO" message="Listening for late-night ideas" />,
    <Log type="OK" message="Bug converted into feature" />,
    <Log type="INFO" message="Initializing chaos engine" />,
    <Log type="WARN" message="Git commit becoming emotional" />,
    <Log type="OK" message="Portfolio reactor online" />,
    <Log type="INFO" message="Pinging coffee servers" />
];

export default function LogBox() {
    const [activeLogs, setActiveLogs] = useState<JSX.Element[]>([ 
        <Log type="OK" message="Booting portfolio kernel" />,
        <Log type="INFO" message="Rehan is on tea break" />,
        <Log type="OK" message="portfolio modules reloaded" />,
        <Log type="WARN" message="Rehan is feeling exhausted" />,
        <Log type="ERROR" message="Rehan is sleeping" />,
        <Log type="OK" message="Ready for incoming connections" />,
        <Log type="WARN" message="Tea level critical" />,
        <Log type="OK" message="Ready Let's code" />,
        <Log type="INFO" message="All system's are operational" />,
        <Log type="WARN" message="Rubber duck debugging initiated" />,
        <Log type="OK" message="Connected to localhost:3000" />,
        <Log type="INFO" message="Fetching memes from prod" />
    ])


    useEffect(() => {
        const interval = setInterval(() => {
            const randomLog =
                logs[Math.floor(Math.random() * logs.length)];
            setActiveLogs((prev) => {
                const updated = [...prev, randomLog];

                if (updated.length > 12) {
                    updated.shift();
                }

                return updated;
            });
        }, 1000);

        return () => clearInterval(interval);
    }, []);


    return (
        <div className="p-4 font-mono border-2 border-green-600 bg-black/70 gap-2 rounded-lg">
            <div className="text-green-600">&gt; logs.txt</div>
            {activeLogs}
        </div>
    )
}