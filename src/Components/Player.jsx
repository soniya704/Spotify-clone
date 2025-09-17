import React, { useContext } from 'react';
import { PlayerContexts } from '../Context/PlayerContexts';
import { items } from '../assets/allItems';

export const Player = () => {

    const { seekBg, seekBar, play, track, pause, previous, next, playStatus, time, seekSong } = useContext(PlayerContexts)

    return (
        <div className='h-[10%] flex items-center justify-between bg-black text-white px-4'>
            <div className='lg:flex items-center gap-4 hidden'>
                <img className='w-12' src={track.image} alt='' />
                <div>
                    <p>{track.name}</p>
                    <p>{track.desc.slice(0, 0)}</p>
                </div>
            </div>
            <div className='flex items-center m-auto flex-col gap-2'>
                <div className='flex gap-4'>
                    <img className='w-4 cursor-pointer' src={items.shuffle_icon} alt='' />
                    <img onClick={previous} className='w-4 cursor-pointer' src={items.prev_icon} alt='' />
                    {playStatus ? <img onClick={pause} className='w-4 cursor-pointer' src={items.pause_icon} alt='' /> :
                        <img onClick={play} className='w-4 cursor-pointer' src={items.plays_icon} />}

                    <img onClick={next} className='w-4 cursor-pointer' src={items.next_icon} />
                    <img className='w-4 cursor-pointer' src={items.loop_icon} />
                </div>

                <div className='flex items-center gap-5'>
                    <p>{time.currentTime.minute}:{time.currentTime.second}</p>
                    <div ref={seekBg} onClick={seekSong} className='w-[60vw] max-w-[500px] bg-gray-400 rounded-full cursor-pointer'>
                        <hr ref={seekBar} className='w-0 h-1 bg-green-800 rounded-full border-none' />
                    </div>
                    <p>{time.totalTime.minute}:{time.totalTime.second}</p>
                </div>
            </div>
            <div className='lg:flex items-center opacity-75 gap-2'>
                <img className='w-4' src={items.plays_icon} alt='' />
                <img className='w-4' src={items.queue_icon} alt='' />
                <img className='w-4' src={items.speaker_icon} alt='' />
                <div className='w-20 h-1 bg-slate-50 rounded'>

                </div>
                <img className='w-4' src={items.mini_player_icon} alt='' />
                <img className='w-4' src={items.zoom_icon} alt='' />

            </div>
        </div>
    )
}
