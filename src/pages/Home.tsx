import SideBar from '../components/SideBar'
import spaceBackground from '../assets/space-background.png'

export default function Home() {
    return (
        <div className='h-screen p-2 flex bg-black'>
            <SideBar/>
            <div className='flex-1 bg-[url(/assets/space-background.png)] bg-cover bg-center' 
            style={{ backgroundImage: `url(${spaceBackground})` }}>
            </div>
        </div>
    )
}