import React, { useEffect, useRef } from 'react'
import { Route, Routes, useLocation } from 'react-router'
import { DisplayHome } from './DisplayHome'
import { albumData } from '../assets/allItems'
import { DisplayAlbums } from './DisplayAlbums'

export const Display = () => {

  const displayRef = useRef()
  const location = useLocation()
  const isAlbums = location.pathname.includes('album')
  const albumId = isAlbums ? location.pathname.slice(-1) : ''
  const bgColor = albumData[Number(albumId)].bgColor;

  useEffect(() => {
    if(isAlbums) {
      displayRef.current.style.background = `linear-gradient(${bgColor},#121212)`
    }
    else {
      displayRef.current.style.background = `#121212`

    }
    
  })
  return (
    <div ref={displayRef} className='w-[100%] px-6 pt-4 bg-[#121212] text-white lg:w-[75%] overflow-auto lg:ml-0 rounded'>
        <Routes>
            <Route path='/' element={<DisplayHome />}/>
            <Route path='/album/:id' element={<DisplayAlbums />}/>
           
        </Routes>

    </div>
  )
}
