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

        <div className="border-2 border-green-600 bg-black/60 font-mono font-semibold text-zinc-400 rounded-lg p-4 flex-1 min-w-[36rem]">
            <div className="text-green-600 mb-8">&gt; show-gitthub-contributions</div>
            <GitHubCalendar username="RehanChalana" blockSize={18} fontSize={16} showWeekdayLabels={true}
                transformData={selectLastHalfYear} showTotalCount={false}
            />
            <a className="cursor-pointer ml-2 hover:text-green-600" href={githubUrl}>github@RehanChalana</a>
        </div>
    )
}