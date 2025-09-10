
import React from 'react'
import Resume from "../assets/Black and White Clean Professional A4 Resume.pdf";

const Navbar = () => {
  return (
    <>
    <header className='z-50'>
      <nav className='flex items-center justify-between py-5 px-3 fixed w-full bg-gray-800'>
    <div>
      <h1 className='text-white text-xl font-bold tracking-wide'>Personal Portofiolo</h1>
    </div>
    <div>
      <ul className='flex items-center justify-center gap-5 text-white'>
        <li className='hover:text-red-700 text-bold cursor-pointer'> <a href="/">Home</a></li>
        <li className='hover:text-red-700 text-bold'>  <a href={Resume} download>Resume</a></li>
       <li className="hover:text-red-700 text-bold ">
  <a  href={`mailto:vanshgupta9919@gmail.com?subject=${encodeURIComponent("subject")}&body=${encodeURIComponent("body")}`} >Contact</a>
</li>
      </ul>
    </div>
      </nav>
    </header>
    </>
  )
}

export default Navbar
