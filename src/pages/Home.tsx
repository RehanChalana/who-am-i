import SideBar from '../components/SideBar'
import spaceBackground from '../assets/space-background.png'
import TopBar from '../components/TopBar'
import IntroBox from '../components/IntroBox'
import LogBox from '../components/LogBox'
import TechStackBox from '../components/TechStackBox'
import GitHubHeatMap from '../components/GitHubHeatMap'
import QuoteBox from '../components/QuoteBox'

export default function Home() {
    return (
        <div className='h-screen p-2 flex bg-black'>
            <SideBar />
            <div className='flex-1 bg-[url(/assets/space-background.png)] bg-cover bg-center bg-black'
                style={{ backgroundImage: `url(${spaceBackground})` }}>
                <TopBar />

                <div className='flex-col flex gap-2'>
                    <div className='flex gap-2 px-2 flex-wrap'>
                        <IntroBox />
                        <LogBox />
                    </div>

                    <div className='flex gap-2 px-2'>
                        <TechStackBox />
                        <GitHubHeatMap />
                        <QuoteBox />
                    </div>
                </div>

            </div>
        </div>
    )
}