import SideBar from '../../components/SideBar'
import spaceBackground from '../../assets/space-background1.png'
import TopBar from '../../components/TopBar'
import IntroBox from './IntroBox'
import LogBox from './LogBox'
import TechStackBox from './TechStackBox'
import GitHubHeatMap from './GitHubHeatMap'
import AboutMeBox from './AboutMeBox'
import MusicPlayer from './MusicPlayer'
import MobileNav from '../../components/MobileNav'
import MySystemBox from './MySystemBox'

export default function Home() {
    return (
        <div className='h-screen flex bg-black page-transition overflow-hidden'>
            {/* Desktop sidebar - left */}
            <div className="hidden lg:block p-2 pr-0">
                <SideBar />
            </div>

            {/* Main content area */}
            <div className='flex-1 flex flex-col min-h-0 min-w-0'>
                <div
                    className='flex-1 bg-black overflow-auto pb-40 lg:pb-0 bg-space'
                    style={{ '--space-bg': `url(${spaceBackground})` } as React.CSSProperties}
                >
                    <TopBar />

                    {/* Dashboard grid - 2 columns x 3 rows on xl */}
                    {/* Row 1 uses 7/5 split so IntroBox is wider */}
                    <div className='grid gap-2 px-2 pb-2'>

                        {/* Row 1: Intro (wider) + About Me */}
                        <div className='grid gap-2 grid-cols-1 xl:grid-cols-12'>
                            <div className="xl:col-span-7">
                                <IntroBox />
                            </div>
                            <div className="xl:col-span-5">
                                <AboutMeBox />
                            </div>
                        </div>

                        {/* Row 2: TechStack + GitHub (equal) */}
                        <div className='grid gap-2 grid-cols-1 xl:grid-cols-2'>
                            <TechStackBox />
                            <GitHubHeatMap />
                        </div>

                        {/* Row 3: MySystem + Logs (equal) */}
                        <div className='grid gap-2 grid-cols-1 xl:grid-cols-2'>
                            <MySystemBox />
                            <LogBox />
                        </div>
                    </div>
                </div>

                {/* Sticky music player footer */}
                <div className='shrink-0 p-2 bg-black border-t border-green-900/50
                    fixed bottom-16 left-0 right-0 z-40
                    lg:static lg:z-auto'>
                    <MusicPlayer />
                </div>
            </div>

            {/* Mobile bottom navigation */}
            <MobileNav />
        </div>
    )
}