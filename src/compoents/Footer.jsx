import React from 'react'
import { FaFacebook, FaGithub, FaInstagram, FaLinkedin, FaTwitter } from 'react-icons/fa'

const Footer = () => {
  return (
    <>
      <div className='sm:flex sm:justify-evenly bg-gray-800 text-white p-5'>
        <div>
          <h3 className='text-green-500 font-bold text-3xl text-center py-2'>
            Vansh Gupta
          </h3>
          <p className='text-center'>MERN Stack Developer</p>
        </div>
        <div>
          <h3 className='text-yellow-600 font-bold text-xl text-center py-2'>Links</h3>
          <ul className='text-center'>
            <li><a href="/">Home</a></li>
            <li><a href="/#Projects">Projects</a></li>
            <li><a href="/#About">About</a></li>
            <li><a href="/#Education">Education</a></li>
            <li><a href="/#Techskills">Skills</a></li>
          </ul>
        </div>
        <div>
          <h3 className='text-yellow-600 font-bold text-4xl text-center py-2'>Follow Me</h3>
          <ul className='text-center'>
            <li><a href="https://www.linkedin.com"><FaLinkedin className='text-2xl mb-2 font-bold text-blue-600 '/></a></li>
            <li><a href="https://github.com/vanshgupta"><FaGithub className='text-2xl mb-2 font-bold text-black' /></a></li>
            <li><a href="https://twitter.com/vanshgupta"><FaTwitter className='text-2xl mb-2 font-bold text-blue-400'/></a></li>
            <li><a href="https://www.instagram.com/vanshgupta/"><FaInstagram className='text-2xl mb-2 font-bold text-pink-600'/></a></li>
            <li><a href="https://www.facebook.com/vanshgupta"><FaFacebook className='text-2xl mb-2 font-bold text-blue-600'/></a></li>
          </ul>
        </div>
      </div>
    </>
  )
}

export default Footer

