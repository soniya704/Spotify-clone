import React, { useContext } from 'react'
import { albumData, items, songsData } from '../assets/allItems'
import { useParams } from 'react-router'
import { PlayerContexts } from '../Context/PlayerContexts'
import { Navbar } from './Navbar'

export const DisplayAlbums = () => {

  const { id } = useParams();
  const albumsData = albumData[id];
  console.log(albumsData)
  const { playWithId } = useContext(PlayerContexts)
  return (
    <>
     <Navbar />
      <div className='mt-4 flex flex-col md:flex-row md:items-end gap-8'>
        <img src={albumsData.image} alt='' className='w-48 rounded' />
        <div className='flex flex-col'>
          <p>PlayList</p>
          <h2 className='text-5xl mb-4 md:text-7xl font-bold'>{albumsData.name}</h2>
          <h4>{albumsData.desc}</h4>
          <p className='mt-1'>
            <img className='inline-block w-5' src={items.spotify_logo} alt='' />
            <b>Spotify</b>
            . 1323,154 likes
            <b>50 Songs</b>
            About 2 hour 30 min
          </p>
        </div>
      </div>
      <div className='grid grid-cols-3 sm:grid-cols-4 mt-10 mb-4 pl-2 text-[#a7a7a7]'>
        <p><b className='mr-4'>#</b>Title</p>
        <p>Album</p>
        <p className='hidden sm:block'>Date Addes</p>
        <img className='m-auto w-4' src={items.clock_icon} alt='' />
      </div>
      {songsData.map((item, index) => (
        <div onClick={() => playWithId(item.id)} key={index} className='grid grid-cols-3 sm:grid-cols-4 text-[#e7e7e7] p-2 gap-2 items-center hover:bg-[#ffffff2b] cursor-pointer'>
          <p className='text-white'>
            <b className='mr-4 text-[#e7e7e7]'>{index + 1}</b>
            <img className='inline w-10 mr-5' src={item.image} alt='' />
            {item.name}
          </p>
          <p className='text-[15px]'>{albumsData.name}</p>
          <p className='text-[15px] hidden sm:block'>5 days ago</p>
          <p className='text-[15px] text-center'>{item.duration}</p>

        </div>
      ))}
    </>
  )
}
