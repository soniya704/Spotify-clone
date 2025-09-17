import React from 'react'
import { items } from '../assets/allItems'
import { useNavigate } from 'react-router'

export const Navbar = () => {

  const navigate = useNavigate()
  return (
    <>
      <div className='flex items-center justify-between font-semibold'>
        <div className='flex items-center gap-2'>
          <img onClick={() => navigate(-1)} src={items.arrow_left} className='w-8 bg-[black] p-2 rounded-2xl cursor-pointer' />
          <img onClick={() => navigate(1)} src={items.arrow_right} className='w-8 bg-black p-2 rounded-2xl cursor-pointer' />

        </div>
        <div className='flex items-center gap-2'>
          <p className='bg-white text-black px-4 py-1 hidden md:block cursor-pointer text-[15px] rounded'>Explore Premium</p>
          <p className='bg-black px-3 py-1 cursor-pointer text-[15px]'>Explore Premium</p>
          <p className='bg-purple-500 text-black w-7 h-7 flex items-center justify-center rounded-full'>G</p>
        </div>
      </div>
      <div className='flex items-center mt-4 gap-2'>
        <p className='bg-white text-black px-4 py-1 rounded-2xl cursor-pointer'>All</p>
        <p className='bg-black px-4 py-1 rounded-2xl cursor-pointer'>Music</p>
        <p className='bg-black px-4 py-1 rounded-2xl cursor-pointer'>Podcasts</p>

      </div>
    </>
  )
}
