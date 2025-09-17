import { createContext, useEffect, useRef, useState } from "react";
import { songsData } from "../assets/allItems";

export const PlayerContexts = createContext();

const PlayerContextsProvider = (props) => {
    const audioRef = useRef();
    const seekBg = useRef();
    const seekBar = useRef();

    const [track, setTrack] = useState(songsData[0]);
    const [playStatus, setPlayStatus] = useState(false);
    const [time, setTime] = useState({
        currentTime: {
            minute: 0,
            second: 0
        },
        totalTime: {
            minute: 0,
            second: 0,
        }
    });

    const play = () => {
        audioRef.current.play();
        setPlayStatus(true)
    }

    const pause = () => {
        audioRef.current.pause();
        setPlayStatus(false);

    }
    useEffect(() => {
        setTimeout(() => {
            audioRef.current.ontimeupdate = () => {
                seekBar.current.style.width = (Math.floor(audioRef.current.currentTime / audioRef.current.duration * 100)) + '%'
                setTime({
                    currentTime: {
                        second: Math.floor(audioRef.current.currentTime % 60),
                        minute: Math.floor(audioRef.current.currentTime / 60)

                    },
                    totalTime: {
                        second: Math.floor(audioRef.current.duration % 60),
                        minute: Math.floor(audioRef.current.duration / 60),

                    }

                })
            }

        }, 1000);

    }, [audioRef])

    const playWithId = async (id) => {
        await setTrack(songsData[id]);
        await audioRef.current.play();
        setPlayStatus(true)

    }
    const previous = async () => {
        if (track.id > 0) {
            await setTrack(songsData[track.id-1])
            await audioRef.current.play();
            setPlayStatus(true)
        }
    }

    const next = async () => {
        if (track.id < songsData.length - 1) {
            await setTrack(songsData[track.id + 1])
            await audioRef.current.play()
            setPlayStatus(true)
        }
    }
    const seekSong = async (e) => {
        console.log(e)
        audioRef.current.currentTime = ((e.nativeEvent.offsetX / seekBg.current.offsetwith) * audioRef.current.duration)
    }

    const contextValue = {
        audioRef,
        play, pause,
        seekBg, seekBar,
        time, setTime,
        previous, next,
        playWithId,
        time, setTime,
        track, setTrack,
        playStatus, setPlayStatus,
        seekSong

    }
    return (
        <PlayerContexts.Provider value={contextValue}>
            {props.children}
        </PlayerContexts.Provider>
    )
}
export default PlayerContextsProvider;