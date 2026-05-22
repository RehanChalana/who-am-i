import SideBar from '../components/SideBar'
import spaceBackground from '../assets/space-background.png'
import TopBar from '../components/TopBar'
import IntroBox from '../components/IntroBox'
import LogBox from '../components/LogBox'

export default function Home() {
    return (
        <div className='h-screen p-2 flex bg-black'>
            <SideBar/>
            <div className='flex-1 bg-[url(/assets/space-background.png)] bg-cover bg-center' 
            style={{ backgroundImage: `url(${spaceBackground})` }}>
                <TopBar/>
                <div className='flex gap-2 px-2'>
                    <IntroBox/>
                    <LogBox/>
                </div>
            </div>
        </div>
    )
}