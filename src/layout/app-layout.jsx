import React from 'react'
import { Outlet } from 'react-router-dom'
import Header from "../components/header";


const AppLayout = () => {
  return (
    <div className='container mx-auto px-14'>
      <main className='min-h-screen container'>
        <Header/>
        <Outlet/>
      </main>
      <div className='pad-10 text-center bg-gray-800 mt-10 text-color-white '>
        Made with ❤️ by Zeo Creative Solutions
      </div>
    </div>
  )
}

export default AppLayout
 