import React from 'react'
import About from './About'
import Education from './Education'
import Techskiils from './Techskiils'
import Recent from './Recent'
import Footer from './Footer'


function Home() {
  return (
    <>   
     <div className='py-28 bg-gray-950 z-30'>
       <About/>
    </div>
    
        <Education/>
        <Techskiils/>
        <Recent/>
     <Footer/>
    </>

  )
}

export default Home


