import AudioPlayer from "react-h5-audio-player";
import 'react-h5-audio-player/lib/styles.css';
import "./music-player.scss";
import { RHAP_UI } from "react-h5-audio-player";

export default function MusicPlayer() {

    return (
        <div className="font-mono text-white p-2 border-2 border-green-600 rounded-lg bg-black/60 flex flex-col sm:flex-row items-center gap-1 sm:gap-0">
            <div className="text-green-600 font-semibold text-xs sm:text-sm shrink-0 truncate max-w-full">
                &gt; Now Playing : I really want to stay at your place
            </div>
            <AudioPlayer
                src="/cyber_punk.mp3"
                layout='horizontal'
                autoPlay={true}
                muted={false}
                loop={true}
                customAdditionalControls={[]}
                className="flex-1 w-full sm:w-auto"
                customProgressBarSection={[
                    RHAP_UI.PROGRESS_BAR
                ]}
            />
        </div>

    )
}