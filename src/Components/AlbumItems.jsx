import React from 'react'
import { useNavigate } from 'react-router';

export const AlbumItems = ({ image, name, id, desc }) => {

    const navigate = useNavigate()
    return (
        <div onClick={() => navigate(`/album/${id}`)} className='min-w-[180px] p-2 px-3 rounded hover:bg-[#ffffff26] cursor-pointer'>
            <img src={image} className='rounded' />
            <p className='font-bold mt-2 mb-1'>{name}</p>
            <p className='text-slate-200 text-sm'>{desc}</p>

        </div>
    )
}
