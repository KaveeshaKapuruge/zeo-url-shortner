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
      {/* <div className='pad-10 text-center bg-gray-800 mt-10 text-color-white '>
        Made with ❤️ by Zeo Creative Solutions
      </div> */}
      <footer className="w-full bg-gray-800 text-white text-center py-4">
        Made with ❤️ by Zeo Creative Solutions
      </footer>
    </div>
  )
}

export default AppLayout
 