import SideBar from '../../components/SideBar'
import spaceBackground from '../../assets/space-background1.png'
import TopBar from '../../components/TopBar'
import IntroBox from './IntroBox'
import LogBox from './LogBox'
import TechStackBox from './TechStackBox'
import GitHubHeatMap from './GitHubHeatMap'
import AboutMeBox from './AboutMeBox'
import MobileNav from '../../components/MobileNav'
import MySystemBox from './MySystemBox'

export default function Home() {
    return (
        <div className='h-dvh flex bg-black page-transition overflow-hidden'>
            {/* Desktop sidebar - left: icon rail below xl, full sidebar at xl+ */}
            <div className="hidden lg:block p-2 pr-0">
                <SideBar />
            </div>

            {/* Main content area */}
            <div className='flex-1 flex flex-col min-h-0 min-w-0'>
                <div
                    className='flex-1 bg-black overflow-y-auto pb-32 lg:pb-16 bg-space'
                    style={{ '--space-bg': `url(${spaceBackground})` } as React.CSSProperties}
                >
                    {/*
                      * The dashboard reacts to the width of this container, not the
                      * viewport. That means it lays out correctly with or without the
                      * sidebar and stays centered on ultra-wide screens.
                      */}
                    <div className='mx-auto w-full max-w-[1500px] px-2 sm:px-3 lg:px-4 pb-2 @container min-h-full flex flex-col'>
                        <TopBar />

                        <div className='grid grid-cols-1 gap-2.5 @2xl:grid-cols-2 @[880px]:grid-cols-12 @[880px]:gap-3 @[880px]:content-between flex-1'>
                            {/* Row 1: Intro (wider) + About Me */}
                            <div className='min-w-0 @2xl:col-span-2 @[880px]:col-span-7'>
                                <IntroBox />
                            </div>
                            <div className='min-w-0 @[880px]:col-span-5'>
                                <AboutMeBox />
                            </div>

                            {/* Row 2: TechStack + GitHub. They split evenly on large screens. */}
                            <div className='min-w-0 @[880px]:col-span-5 @[1080px]:col-span-6'>
                                <TechStackBox />
                            </div>
                            <div className='min-w-0 @[880px]:col-span-7 @[1080px]:col-span-6'>
                                <GitHubHeatMap />
                            </div>

                            {/* Row 3: MySystem + Logs. On tablet, GitHub pairs with Logs instead. */}
                            <div className='min-w-0 @2xl:col-span-2 @2xl:order-6 @[880px]:order-none @[880px]:col-span-7 @[1080px]:col-span-6'>
                                <MySystemBox />
                            </div>
                            <div className='min-w-0 @2xl:order-5 @[880px]:order-none @[880px]:col-span-5 @[1080px]:col-span-6'>
                                <LogBox />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Mobile bottom navigation */}
            <MobileNav />
        </div>
    )
}
