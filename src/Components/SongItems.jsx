import React, { useContext } from 'react'
import { PlayerContexts } from '../Context/PlayerContexts'

export const SongItems = ({name, image, desc, id}) => {

  const {playWithId} = useContext(PlayerContexts)
  return (
    <div onClick={() => playWithId(id)} className='min-w-[180px] p-2 px-3 rounded hover:bg-[#ffffff26] cursor-pointer'>
        <img src={image} className='rounded'/>  
        <p className='font-bold mt-2 mb-1 '>{name}</p>
        <p className='text-scale-200 text-sm'>{desc}</p>

    </div>
  )
}
