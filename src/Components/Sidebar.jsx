import React from 'react'
import { MdOutlineHome } from "react-icons/md";
import { IoSearchOutline } from "react-icons/io5";
import { FaPlus } from "react-icons/fa6";
import { TbLibraryMinus } from "react-icons/tb";
import { IoArrowForwardSharp } from "react-icons/io5";

export const Sidebar = () => {
    return (
        <div className='w-[25%] h-full p-2 gap-2 text-white hidden flex-col lg:flex'>
            <div className='bg-[#121212] h-[15%] flex flex-col justify-around rounded '>
                <div className='flex items-center pl-8 gap-3 cursor-pointer'>
                    <MdOutlineHome className='w-6' />
                    <p className='font-bold'>Home</p>

                </div>
                <div className='flex items-center pl-8 gap-3 cursor-pointer'>
                    <IoSearchOutline className='w-6' />
                    <p className='font-bold'>Search</p>
                </div>
            </div>

            <div className='bg-[#121212] h-[85%] rounded'>
                <div className='flex items-center p-4 justify-between'>
                    <div className='flex items-center gap-4'>
                        <TbLibraryMinus className='w-8' />
                        <p className='font-semibold'>Your Library</p>
                    </div>
                    <div className='flex items-center gap-4'>
                        <IoArrowForwardSharp />
                        <FaPlus />
                    </div>
                </div>

                <div className='bg-[#242424] flex flex-col items-start justify-start font-semibold p-4 rounded gap-1 pl-4 m-2'>
                    <h1>Create your first playlist</h1>
                    <p>It's easy we will help you</p>
                    <button className='bg-white text-black px-4 py-1.5 rounded-full mt-4 text-[15px]'>Create Playlist</button>
                </div>

                <div className='bg-[#242424] flex flex-col items-start justify-start font-semibold p-4 rounded gap-1 pl-4 m-2 mt-4'>
                    <h1>Lets's find some podcasts to follow</h1>
                    <p>We'll keep you update on new episode</p>
                    <button className='bg-white text-black px-4 py-1.5 rounded-full mt-4 text-[15px]'>Browse Podcasts</button>
                </div>
            </div>
        </div>
    )
}
