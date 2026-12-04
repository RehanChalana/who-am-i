export default function SideBarFetch() {
    return (
        <div className="flex-1 min-h-0 flex items-end justify-center overflow-hidden p-2">
            <svg
                viewBox="0 0 200 200"
                role="img"
                aria-label="Planet"
                className="h-auto w-full max-w-[240px] text-green-600"
            >
                <g fill="none" stroke="currentColor" strokeWidth="1.2">
                    <circle cx="100" cy="100" r="42" opacity="0.95" />
                    <ellipse cx="100" cy="100" rx="76" ry="20" transform="rotate(-18 100 100)" opacity="0.85" />
                    <ellipse cx="100" cy="100" rx="62" ry="14" transform="rotate(-18 100 100)" opacity="0.45" />
                    <path d="M62 82c8-10 22-16 38-16" opacity="0.5" />
                    <path d="M70 126c10 8 22 12 34 12" opacity="0.35" />
                    <path d="M132 75c8 8 12 18 12 30" opacity="0.4" />
                    <circle cx="100" cy="100" r="48" strokeDasharray="1 6" opacity="0.35" />
                </g>
                <g fill="currentColor" opacity="0.75">
                    <circle cx="26" cy="64" r="1.2" />
                    <circle cx="48" cy="26" r="1" />
                    <circle cx="158" cy="46" r="1.3" />
                    <circle cx="176" cy="112" r="1" />
                    <circle cx="142" cy="168" r="1.2" />
                    <circle cx="42" cy="146" r="1" />
                    <circle cx="18" cy="118" r="1.1" />
                    <circle cx="120" cy="22" r="1" />
                </g>
            </svg>
        </div>
    );
}
