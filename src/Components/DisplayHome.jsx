import React from 'react';
import { Navbar } from './Navbar';
import { albumData, songsData } from '../assets/allItems';
import { AlbumItems } from './AlbumItems';
import { SongItems } from './SongItems';



export const DisplayHome = () => {
  return (
    <>
     <Navbar />
    <div className='mb-4'>
      <h1 className='my-5 font-bold text-2xl'>Feature Charts</h1>
      <div className='flex overflow-auto'>
        {albumData.map((item, index) => (<AlbumItems key={index} name={item.name} image={item.image} id={item.id} desc={item.desc}/>))}

      </div>
    </div>

    <div className='mb-4'>
      <h1 className='my-5 font-bold text-2xl'>Today's biggest hits</h1>
      <div className='flex overflow-auto'>
        {songsData.map((item, index) => (<SongItems key={index} name={item.name} image={item.image} id={item.id} desc={item.desc} />))}

      </div>
    </div>
    </>
  )
}
