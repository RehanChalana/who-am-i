import { useEffect, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import {
    FaChevronDown,
    FaChevronUp,
    FaGripLines,
    FaPause,
    FaPlay,
    FaRedo,
    FaVolumeMute,
    FaVolumeUp,
} from "react-icons/fa";

type Track = {
    title: string;
    artist: string;
    src: string;
};

type Mode = "mobile" | "desktop";
type Position = { right: number; bottom: number };

const tracks: Track[] = [
    {
        title: "I really want to stay at your house",
        artist: "Rosa Walton & Hallie Coggins",
        src: "/cyber_punk.mp3",
    },
];

const SEGMENTS = 24;
const COLLAPSED_SEGMENTS = 32;
const RING_RADIUS = 25;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

const formatTime = (seconds: number) => {
    if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
    const minutes = Math.floor(seconds / 60);
    const remainder = Math.floor(seconds % 60);
    return `${minutes}:${remainder.toString().padStart(2, "0")}`;
};

const clamp = (value: number, min: number, max: number) =>
    Math.min(Math.max(value, min), max);

const readStorage = (key: string) => {
    try {
        return localStorage.getItem(key);
    } catch {
        return null;
    }
};

const writeStorage = (key: string, value: string) => {
    try {
        localStorage.setItem(key, value);
    } catch {
        // Storage can be unavailable in privacy modes; the player still works.
    }
};

const getMode = (): Mode => {
    if (typeof window === "undefined") return "mobile";
    return window.matchMedia("(min-width: 1024px)").matches ? "desktop" : "mobile";
};

const positionKey = (mode: Mode) => `rc-player-anchor-${mode}`;

const readPosition = (mode: Mode): Position | null => {
    const raw = readStorage(positionKey(mode));
    if (!raw) return null;

    try {
        const parsed = JSON.parse(raw) as Position;
        if (!Number.isFinite(parsed.right) || !Number.isFinite(parsed.bottom)) return null;
        return { right: parsed.right, bottom: parsed.bottom };
    } catch {
        return null;
    }
};

export default function MusicPlayer() {
    const track = tracks[0];
    const audioRef = useRef<HTMLAudioElement>(null);
    const playerRef = useRef<HTMLDivElement>(null);
    const ringRef = useRef<HTMLDivElement>(null);
    const dragRef = useRef<{
        id: number;
        startX: number;
        startY: number;
        startRight: number;
        startBottom: number;
        moved: boolean;
    } | null>(null);
    const lastPositionRef = useRef<Position | null>(null);
    const suppressClickRef = useRef(false);
    const scrubbingRef = useRef(false);

    const [mode, setMode] = useState<Mode>(getMode);
    const [position, setPosition] = useState<Position | null>(() => readPosition(getMode()));
    const [dragging, setDragging] = useState(false);
    const [expanded, setExpanded] = useState(() => readStorage("rc-player-expanded") === "true");
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);
    const [muted, setMuted] = useState(false);
    const [loop, setLoop] = useState(() => readStorage("rc-player-loop") !== "false");
    const [volume, setVolume] = useState(() => {
        const stored = readStorage("rc-player-volume");
        if (stored === null) return 0.6;
        const parsed = Number(stored);
        return Number.isFinite(parsed) && parsed >= 0 && parsed <= 1 ? parsed : 0.6;
    });

    useEffect(() => {
        writeStorage("rc-player-expanded", String(expanded));
    }, [expanded]);

    useEffect(() => {
        writeStorage("rc-player-volume", String(volume));
    }, [volume]);

    useEffect(() => {
        writeStorage("rc-player-loop", String(loop));
    }, [loop]);

    useEffect(() => {
        const audio = audioRef.current;
        if (!audio) return;
        audio.volume = volume;
        audio.muted = muted;
        audio.loop = loop;
    }, [volume, muted, loop]);

    useEffect(() => {
        const media = window.matchMedia("(min-width: 1024px)");
        const onChange = () => {
            const nextMode: Mode = media.matches ? "desktop" : "mobile";
            setMode(nextMode);
            setPosition(readPosition(nextMode));
        };

        media.addEventListener("change", onChange);
        return () => media.removeEventListener("change", onChange);
    }, []);

    useEffect(() => {
        const onResize = () => {
            setPosition((current) => {
                if (!current || !playerRef.current) return current;
                const element = playerRef.current;
                const right = clamp(current.right, 8, Math.max(8, window.innerWidth - element.offsetWidth - 8));
                const bottom = clamp(current.bottom, 8, Math.max(8, window.innerHeight - element.offsetHeight - 8));
                return right === current.right && bottom === current.bottom ? current : { right, bottom };
            });
        };

        window.addEventListener("resize", onResize);
        return () => window.removeEventListener("resize", onResize);
    }, []);

    const progress = duration > 0 ? Math.min(1, currentTime / duration) : 0;
    const filled = Math.round(progress * SEGMENTS);
    const empty = SEGMENTS - filled;
    const collapsedFilled = Math.round(progress * COLLAPSED_SEGMENTS);
    const collapsedEmpty = COLLAPSED_SEGMENTS - collapsedFilled;

    const seekTo = (seconds: number) => {
        const audio = audioRef.current;
        if (!audio || !Number.isFinite(audio.duration)) return;
        const next = clamp(seconds, 0, audio.duration);
        audio.currentTime = next;
        setCurrentTime(next);
    };

    const togglePlay = async () => {
        const audio = audioRef.current;
        if (!audio) return;

        if (audio.paused) {
            try {
                await audio.play();
            } catch {
                // Autoplay can be blocked until a user gesture; the click itself is one.
            }
        } else {
            audio.pause();
        }
    };

    const beginDrag = (event: ReactPointerEvent<HTMLElement>) => {
        if (event.button !== 0 || !playerRef.current) return;
        const rect = playerRef.current.getBoundingClientRect();

        dragRef.current = {
            id: event.pointerId,
            startX: event.clientX,
            startY: event.clientY,
            startRight: window.innerWidth - rect.right,
            startBottom: window.innerHeight - rect.bottom,
            moved: false,
        };
        suppressClickRef.current = false;
        lastPositionRef.current = null;
        try {
            event.currentTarget.setPointerCapture(event.pointerId);
        } catch {
            // Pointer capture can fail for synthetic/edge-case pointer events.
        }
    };

    const moveDrag = (event: ReactPointerEvent<HTMLElement>) => {
        const drag = dragRef.current;
        if (!drag || drag.id !== event.pointerId || !playerRef.current) return;

        const dx = event.clientX - drag.startX;
        const dy = event.clientY - drag.startY;
        if (!drag.moved && Math.hypot(dx, dy) < 6) return;

        drag.moved = true;
        setDragging(true);

        const element = playerRef.current;
        const next = {
            right: clamp(drag.startRight - dx, 8, Math.max(8, window.innerWidth - element.offsetWidth - 8)),
            bottom: clamp(drag.startBottom - dy, 8, Math.max(8, window.innerHeight - element.offsetHeight - 8)),
        };

        lastPositionRef.current = next;
        setPosition(next);
    };

    const endDrag = (event: ReactPointerEvent<HTMLElement>) => {
        const drag = dragRef.current;
        if (!drag || drag.id !== event.pointerId) return;

        if (drag.moved) {
            suppressClickRef.current = true;
            const finalPosition = lastPositionRef.current;
            if (finalPosition) {
                writeStorage(positionKey(mode), JSON.stringify(finalPosition));
            }
        }

        dragRef.current = null;
        setDragging(false);
        try {
            event.currentTarget.releasePointerCapture(event.pointerId);
        } catch {
            // The pointer may already have been released by the browser.
        }
    };

    const handlePlayClick = () => {
        if (suppressClickRef.current) {
            suppressClickRef.current = false;
            return;
        }
        void togglePlay();
    };

    const updateScrub = (clientX: number, clientY: number) => {
        const ring = ringRef.current;
        if (!ring || !duration) return;

        const rect = ring.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        let angle = (Math.atan2(clientY - centerY, clientX - centerX) * 180) / Math.PI + 90;
        if (angle < 0) angle += 360;
        seekTo((angle / 360) * duration);
    };

    const beginScrub = (event: ReactPointerEvent<HTMLDivElement>) => {
        if (event.button !== 0) return;
        scrubbingRef.current = true;
        try {
            event.currentTarget.setPointerCapture(event.pointerId);
        } catch {
            // Pointer capture can fail for synthetic/edge-case pointer events.
        }
        updateScrub(event.clientX, event.clientY);
    };

    const moveScrub = (event: ReactPointerEvent<HTMLDivElement>) => {
        if (scrubbingRef.current) updateScrub(event.clientX, event.clientY);
    };

    const endScrub = (event: ReactPointerEvent<HTMLDivElement>) => {
        scrubbingRef.current = false;
        try {
            event.currentTarget.releasePointerCapture(event.pointerId);
        } catch {
            // The pointer may already have been released by the browser.
        }
    };

    const positionStyle = position
        ? { right: position.right, bottom: position.bottom }
        : undefined;

    const rootWidth = expanded
        ? "w-[min(420px,calc(100vw-2rem))] lg:w-[380px]"
        : mode === "desktop"
            ? "w-[380px]"
            : "size-14";

    return (
        <div
            ref={playerRef}
            style={positionStyle}
            className={`fixed z-40 font-mono select-none ${position ? "" : "bottom-20 right-4 lg:bottom-2 lg:right-4"} ${rootWidth} ${dragging ? "cursor-grabbing" : ""}`}
        >
            <audio
                ref={audioRef}
                src={track.src}
                preload="metadata"
                className="hidden"
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                onEnded={() => setIsPlaying(false)}
                onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
                onDurationChange={(event) => setDuration(event.currentTarget.duration)}
                onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
            />

            {expanded ? (
                <div className="overflow-hidden rounded-lg border-2 border-green-600 bg-black/90 shadow-lg shadow-green-950/40 backdrop-blur-sm">
                    <div
                        className="flex touch-none items-center justify-between gap-2 border-b border-green-900/60 px-3 py-2 cursor-grab active:cursor-grabbing"
                        onPointerDown={beginDrag}
                        onPointerMove={moveDrag}
                        onPointerUp={endDrag}
                        onPointerCancel={endDrag}
                        title="Drag to move"
                    >
                        <div className="flex items-center gap-1.5 text-xs text-green-600">
                            <FaGripLines className="text-[0.55rem] text-zinc-700" />
                            <span>&gt; now_playing</span>
                        </div>
                        <button
                            type="button"
                            onPointerDown={(event) => event.stopPropagation()}
                            onClick={() => setExpanded(false)}
                            className="rounded p-1 text-zinc-500 transition-colors hover:text-green-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-600"
                            aria-label="Collapse music player"
                        >
                            <FaChevronDown />
                        </button>
                    </div>

                    <div className="px-4 py-3">
                        <div className="truncate text-sm text-zinc-200" title={track.title}>{track.title}</div>
                        <div className="truncate text-xs text-zinc-600">{track.artist}</div>

                        <div className="relative mt-3">
                            <div className="flex items-center justify-between gap-3">
                                <div className="text-[0.7rem] leading-none tracking-tight whitespace-nowrap" aria-hidden="true">
                                    <span className="text-zinc-600">[</span>
                                    <span className="text-green-500">{"█".repeat(filled)}</span>
                                    <span className="text-zinc-700">{"░".repeat(empty)}</span>
                                    <span className="text-zinc-600">]</span>
                                </div>
                                <div className="text-[0.65rem] text-zinc-500 whitespace-nowrap">
                                    {formatTime(currentTime)} / {formatTime(duration)}
                                </div>
                            </div>
                            <input
                                type="range"
                                min={0}
                                max={duration || 0}
                                step={0.1}
                                value={Math.min(currentTime, duration || 0)}
                                onChange={(event) => seekTo(Number(event.target.value))}
                                disabled={!duration}
                                className="absolute inset-0 h-full w-full cursor-pointer opacity-0 disabled:cursor-default"
                                aria-label="Seek through track"
                            />
                        </div>

                        <div className="mt-3 flex items-center gap-3">
                            <button
                                type="button"
                                onClick={handlePlayClick}
                                className="flex size-10 items-center justify-center rounded-full border-2 border-green-700 text-green-500 transition-colors hover:bg-green-500 hover:text-black focus:outline-none focus-visible:ring-2 focus-visible:ring-green-600"
                                aria-label={isPlaying ? "Pause" : "Play"}
                            >
                                {isPlaying ? <FaPause /> : <FaPlay className="ml-0.5" />}
                            </button>

                            <button
                                type="button"
                                onClick={() => setLoop((value) => !value)}
                                className={`text-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-green-600 ${loop ? "text-green-500" : "text-zinc-600 hover:text-green-500"}`}
                                aria-label={loop ? "Disable loop" : "Enable loop"}
                                aria-pressed={loop}
                            >
                                <FaRedo />
                            </button>

                            <div className="ml-auto flex items-center gap-2">
                                <button
                                    type="button"
                                    onClick={() => setMuted((value) => !value)}
                                    className="text-zinc-500 transition-colors hover:text-green-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-600"
                                    aria-label={muted ? "Unmute" : "Mute"}
                                    aria-pressed={muted}
                                >
                                    {muted || volume === 0 ? <FaVolumeMute /> : <FaVolumeUp />}
                                </button>
                                <input
                                    type="range"
                                    min={0}
                                    max={1}
                                    step={0.01}
                                    value={muted ? 0 : volume}
                                    onChange={(event) => {
                                        const next = Number(event.target.value);
                                        setVolume(next);
                                        setMuted(false);
                                    }}
                                    className="w-16 cursor-pointer accent-green-500"
                                    aria-label="Volume"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            ) : mode === "desktop" ? (
                <div className="rounded-lg border-2 border-green-600 bg-black/90 shadow-lg shadow-green-950/40 backdrop-blur-sm">
                    <div className="flex items-center gap-2 px-2.5 py-2">
                        <button
                            type="button"
                            onClick={handlePlayClick}
                            className="flex size-8 shrink-0 items-center justify-center rounded-full border-2 border-green-700 text-green-500 transition-colors hover:bg-green-500 hover:text-black focus:outline-none focus-visible:ring-2 focus-visible:ring-green-600"
                            aria-label={isPlaying ? "Pause" : "Play"}
                        >
                            {isPlaying ? <FaPause className="text-xs" /> : <FaPlay className="ml-0.5 text-xs" />}
                        </button>

                        <div
                            className="min-w-0 flex-1 cursor-grab touch-none active:cursor-grabbing"
                            onPointerDown={beginDrag}
                            onPointerMove={moveDrag}
                            onPointerUp={endDrag}
                            onPointerCancel={endDrag}
                            title="Drag to move"
                        >
                            <div className="flex items-center gap-1.5 text-[0.58rem] uppercase tracking-widest text-green-600">
                                <FaGripLines className="text-[0.5rem] text-zinc-700" />
                                <span>now playing</span>
                            </div>
                            <div className="truncate text-xs text-zinc-300" title={track.title}>{track.title}</div>
                            <div className="relative mt-1 py-0.5">
                                <div className="text-[0.55rem] leading-none tracking-tight" aria-hidden="true">
                                    <span className="text-green-500">{"█".repeat(collapsedFilled)}</span>
                                    <span className="text-zinc-600">{"░".repeat(collapsedEmpty)}</span>
                                </div>
                                <input
                                    type="range"
                                    min={0}
                                    max={duration || 0}
                                    step={0.1}
                                    value={Math.min(currentTime, duration || 0)}
                                    onChange={(event) => seekTo(Number(event.target.value))}
                                    onPointerDown={(event) => event.stopPropagation()}
                                    disabled={!duration}
                                    className="absolute inset-0 w-full cursor-pointer opacity-0 disabled:cursor-default"
                                    aria-label="Seek through track"
                                />
                            </div>
                        </div>

                        <button
                            type="button"
                            onClick={() => setExpanded(true)}
                            className="rounded p-1 text-zinc-500 transition-colors hover:text-green-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-600"
                            aria-label="Expand music player"
                        >
                            <FaChevronUp />
                        </button>
                    </div>
                </div>
            ) : (
                <div className="relative size-14">
                    <svg className="absolute inset-0 -rotate-90" viewBox="0 0 56 56" aria-hidden="true">
                        <circle cx="28" cy="28" r={RING_RADIUS} fill="none" stroke="#27272a" strokeWidth="3" />
                        <circle
                            cx="28"
                            cy="28"
                            r={RING_RADIUS}
                            fill="none"
                            stroke="#22c55e"
                            strokeWidth="3"
                            strokeLinecap="round"
                            strokeDasharray={RING_CIRCUMFERENCE}
                            strokeDashoffset={RING_CIRCUMFERENCE * (1 - progress)}
                        />
                    </svg>

                    <div
                        ref={ringRef}
                        className="absolute inset-0 z-0 touch-none cursor-pointer rounded-full"
                        role="slider"
                        tabIndex={0}
                        aria-label="Seek through track"
                        aria-valuemin={0}
                        aria-valuemax={Math.round(duration)}
                        aria-valuenow={Math.round(currentTime)}
                        onPointerDown={beginScrub}
                        onPointerMove={moveScrub}
                        onPointerUp={endScrub}
                        onPointerCancel={endScrub}
                        onKeyDown={(event) => {
                            if (event.key === "ArrowRight") seekTo(currentTime + 5);
                            if (event.key === "ArrowLeft") seekTo(currentTime - 5);
                        }}
                    />

                    <button
                        type="button"
                        onClick={handlePlayClick}
                        onPointerDown={beginDrag}
                        onPointerMove={moveDrag}
                        onPointerUp={endDrag}
                        onPointerCancel={endDrag}
                        className="absolute left-1/2 top-1/2 z-10 flex size-10 -translate-x-1/2 -translate-y-1/2 touch-none items-center justify-center rounded-full bg-black text-green-500 transition-colors hover:bg-green-500 hover:text-black focus:outline-none focus-visible:ring-2 focus-visible:ring-green-600"
                        aria-label={isPlaying ? "Pause" : "Play"}
                        title={`${track.title} — drag to move`}
                    >
                        {isPlaying ? <FaPause className="text-sm" /> : <FaPlay className="ml-0.5 text-sm" />}
                    </button>

                    <button
                        type="button"
                        onClick={() => setExpanded(true)}
                        className="absolute -right-1 -top-1 z-20 flex size-5 items-center justify-center rounded-full border border-green-700 bg-black text-green-500 transition-colors hover:bg-green-500 hover:text-black focus:outline-none focus-visible:ring-2 focus-visible:ring-green-600"
                        aria-label="Expand music player"
                    >
                        <FaChevronUp className="text-[0.5rem]" />
                    </button>
                </div>
            )}
        </div>
    );
}
