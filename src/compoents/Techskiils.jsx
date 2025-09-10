import React from 'react'
import { FaHtml5, FaJava, FaNode, FaPython, FaReact } from 'react-icons/fa'
import { SiJavascript, SiMongodb } from 'react-icons/si'
import { PiFileCss } from "react-icons/pi"

const Techskiils = () => {
  const skillsData = [
    {
      title: "Languages",
      skills: [
        {
          name: "Javascript",
          level: <span className='text-yellow-400'>Advance</span>,
          icon: <SiJavascript className='text-yellow-400' />
        },
        {
          name: "HTML",
          level: <span className='text-red-500'>Advance</span>,
          icon: <FaHtml5 className='text-red-500' />
        },
        {
          name: "CSS",
          level: <span className='text-blue-400'>Advance</span>,
          icon: <PiFileCss className='text-blue-400' />
        },
        {
          name: "Java",
          level: <span className='text-violet-500'>Advance</span>,
          icon: <FaJava className='text-violet-500' />
        },
        {
          name: "React",
          level: <span className='text-green-500'>Advance</span>,
          icon: <FaReact className='text-green-500' />
        }
      ]
    },
    {
      title: "Backend",
      skills: [
          {
          name: "Javascript",
          level: <span className='text-yellow-400'>Intermediate</span>,
          icon: <SiJavascript className='text-yellow-400' />
        },
        {
          name: "Node.js",
          level: <span className='text-green-400'>Intermediate</span>,
          icon: <FaNode className='text-green-400' />
        },
        {
          name: "Express.js",
          level: <span className='text-gray-400'>Intermediate</span>,
          icon: <FaNode className='text-gray-400' />
        },
        {
          name: "MongoDB",
          level: <span className='text-green-600'>Intermediate</span>,
          icon: <SiMongodb className='text-green-600' />
        },
        {
          name: "Python",
          level: <span className='text-yellow-700'>Intermediate</span>,
          icon: <FaPython className='text-yellow-700'/>
        }
      ]
    }
  ];

  
  return (
  <div className='my-2' id='Techskills'>
    <h1 className='text-center font-bold text-4xl'>Tech Skills</h1>
    <div className='flex flex-wrap items-center justify-center gap-5'>
      {skillsData?.map((item) => (
        <div key={item.title} className='text-center shadow-2xl h-60 shadow-gray-400 p-5 px-10'>
          <h2 className='font-bold text-2xl my-1'>{item.title}</h2>
          <ul>
            {item.skills?.map((element) => (
              <li 
                key={element.name} 
                className='flex items-center justify-between gap-5 shadow-2xl shadow-amber-50 my-3 hover:scale-105 transition-all ease-in text-md font-medium'
              >
                <div className='text-xl '>{element.icon}</div>
                <div className='font-medium'>{element.name}</div>
                <div className='text-sm'>{element.level}</div>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </div>
)
}

export default Techskiils
