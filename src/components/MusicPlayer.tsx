import AudioPlayer from "react-h5-audio-player";
import 'react-h5-audio-player/lib/styles.css';
import "../components/music-player.scss";
import { RHAP_UI } from "react-h5-audio-player";

export default function MusicPlayer() {

    return (
        <div className="font-mono text-white p-2 border-2 border-green-600 rounded-lg bg-black/60 flex items-center">
            <div className="text-green-600 font-semibold">&gt; Now Playing : I really want to stay at your place </div>
            <AudioPlayer
                src="/cyber_punk.mp3"
                layout='horizontal'
                autoPlay={true}
                muted={false}
                loop={true}
                customAdditionalControls={[]}
                className="flex-1"
                customProgressBarSection={[
                    RHAP_UI.PROGRESS_BAR
                ]}
            />
        </div>

    )
}