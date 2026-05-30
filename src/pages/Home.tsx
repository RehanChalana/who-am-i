import SideBar from '../components/SideBar'
import spaceBackground from '../assets/space-background1.png'
import TopBar from '../components/TopBar'
import IntroBox from '../components/IntroBox'
import LogBox from '../components/LogBox'
import TechStackBox from '../components/TechStackBox'
import GitHubHeatMap from '../components/GitHubHeatMap'
import QuoteBox from '../components/QuoteBox'
import MusicPlayer from '../components/MusicPlayer'

export default function Home() {
    return (
        <div className='h-screen p-2 flex bg-black'>
            <SideBar />
            
            <div className='flex-1 bg-cover bg-center bg-black overflow-auto'
                style={{ backgroundImage: `url(${spaceBackground})` }}>
                <div>
                    <TopBar />

                    <div className='flex-col flex gap-2'>
                        <div className='flex flex-wrap gap-2 px-2'>
                            <IntroBox />
                            <LogBox />
                            <TechStackBox />
                            <GitHubHeatMap />
                            <QuoteBox />
                        </div>

                        {/* <div className='flex gap-2 px-2'>
                           
                        </div> */}

                        <div className='px-2'>
                            <MusicPlayer/>
                        </div>

                    </div>
                </div>

            </div>
        </div>
    )
}