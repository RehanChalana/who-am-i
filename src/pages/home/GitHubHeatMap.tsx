import { useLayoutEffect, useRef, useState } from "react";
import { GitHubCalendar, type Activity } from "react-github-calendar";

/** Keep only the last `months` calendar months (including the current one). */
const selectLastMonths = (contributions: Activity[], months: number) => {
    const cutoff = new Date();
    cutoff.setMonth(cutoff.getMonth() - months + 1, 1);
    cutoff.setHours(0, 0, 0, 0);

    return contributions.filter((activity) => new Date(activity.date) >= cutoff);
};

export default function GitHubHeatMap() {
    const githubUrl = "https://github.com/RehanChalana";

    const calendarRef = useRef<HTMLDivElement>(null);
    const [width, setWidth] = useState(0);

    // Size the calendar to the card instead of letting it overflow or scroll.
    useLayoutEffect(() => {
        const el = calendarRef.current;
        if (!el) return;

        const updateWidth = () => setWidth(el.getBoundingClientRect().width);
        updateWidth();

        const observer = new ResizeObserver(updateWidth);
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    // Narrow cards show fewer months so the blocks stay readable, while
    // wide cards use a full year of contributions instead of empty space.
    const months = width < 360 ? 3 : width < 430 ? 4 : 6;
    const showWeekdayLabels = width >= 330;
    const weeks = Math.ceil(months * 4.35);
    const labelSpace = showWeekdayLabels ? 42 : 6;
    const blockMargin = 3;
    const blockSize = Math.max(
        8,
        Math.min(28, Math.floor(Math.max(0, width - labelSpace) / weeks) - blockMargin)
    );

    return (
        <div className="@container border-2 border-green-600 bg-black/60 font-mono font-semibold text-zinc-400 rounded-lg p-3 @2xl:p-4 min-w-0 flex flex-col h-full">
            <div className="text-green-600 mb-3 @2xl:mb-4 text-sm @2xl:text-base">&gt; show-github-contributions</div>

            <div ref={calendarRef} className="flex-1 min-w-0 flex items-center justify-center">
                <GitHubCalendar
                    username="RehanChalana"
                    blockSize={blockSize}
                    blockMargin={blockMargin}
                    fontSize={12}
                    showWeekdayLabels={showWeekdayLabels}
                    transformData={(data) => selectLastMonths(data, months)}
                    showTotalCount={false}
                />
            </div>

            <a
                className="cursor-pointer mt-3 @2xl:mt-4 hover:text-green-600 text-sm @2xl:text-base truncate"
                href={githubUrl}
            >
                github@RehanChalana
            </a>
        </div>
    )
}
