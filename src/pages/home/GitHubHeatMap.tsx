import { GitHubCalendar } from "react-github-calendar";


export default function GitHubHeatMap() {

    const githubUrl = "https://github.com/RehanChalana";

    const selectLastHalfYear = (contributions: any[]) => {
        const currentYear = new Date().getFullYear();
        const currentMonth = new Date().getMonth();
        const shownMonths = 6;

        return contributions.filter(activity => {
            const date = new Date(activity.date);
            const monthOfDay = date.getMonth();

            return (
                date.getFullYear() === currentYear &&
                monthOfDay > currentMonth - shownMonths &&
                monthOfDay <= currentMonth
            );
        });
    };

    return (

        <div className="border-2 border-green-600 bg-black/60 font-mono font-semibold text-zinc-400 rounded-lg p-4 min-w-0 flex flex-col h-full">
            <div className="text-green-600 mb-4 text-sm lg:text-base">&gt; show-github-contributions</div>
            <div className="overflow-x-auto flex-1 flex items-center justify-center">
                <GitHubCalendar username="RehanChalana" blockSize={16} fontSize={14} showWeekdayLabels={true}
                    transformData={selectLastHalfYear} showTotalCount={false}
                />
            </div>
            <a className="cursor-pointer mt-4 hover:text-green-600 text-sm lg:text-base" href={githubUrl}>github@RehanChalana</a>
        </div>
    )
}