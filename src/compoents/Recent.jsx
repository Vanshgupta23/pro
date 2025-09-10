import React from 'react'

const project = [
    {
        id:1,
        name:"Personal Portfolio",
        description:"I will create a sleek ,responive website using website  using HTMl , CSS , JS",
        technology:[
            "HTML",
            "CSS",
            "Javascript",
            "React",
            "TailwindCss",
            "Frame-motion",
        ],
    },
    {
        id:2,
        name:"E-Commerce website",
        description: " I create a e-commerece wesbite using website  using HTMl , CSS , JS",
        technology:[
             "HTML",
            "CSS",
            "Javascript",
            "React",
            "TailwindCss",
            "Frame-motion",
            "Node.js",
            "Express.js",
            "MongoDb",
        ],
    },
    {
       id:3,
        name:"Socail Media App",
        description: " I create a e-commerece wesbite using website  using HTMl , CSS , JS",
        technology:[
             "HTML",
            "CSS",
            "Javascript",
            "React",
            "TailwindCss",
            "Frame-motion",
            "Node.js",
            "Express.js",
            "MongoDb",
        ],  
    },
    {
         id:4,
        name:"AI image Genertor",
        description: " I create a e-commerece wesbite using website  using HTMl , CSS , JS,where user can genrate you image ",
        technology:[
             "HTML",
            "CSS",
            "Javascript",
            "React",
            "TailwindCss",
            "Frame-motion",
            "Node.js",
            "Express.js",
            "MongoDb",
            "OpenAi",
            "imageing API",
            "Use Imagepig API key",
            "cloudinary for image storage ",
        ],
    }
]

export const Recent = () => {
  return (
    <>
    <div className='my-10' id='Recent'>
      <h1 className='text-center font-bold text-4xl text-gray-700 my-3'>Recent Work</h1>
      <ul className='flex flex-wrap items-center justify-center gap-5 mt-5'>
        {project.length > 0  &&  
        project.map((item) => (
            <li key={item.id} className='w-1/3 shadow-lg p-5 rounded-md hover:scale-105 transition-all ease-in duration-300'>
                <h2 className='text-xl font-bold py-3 text-gray-800'>{item.name}</h2>
                <p>{item.description}</p>
                <ul className='flex flex-wrap items-center justify-start gap-3 my-5'>
                  {item.technology.length > 0 &&
                  item.technology.map((technology, index) => (
                    <li key={index} className='bg-gray-200 text-gray-700 px-5 py-2 shadow-gray-400'>{technology}</li>
                  ))}
                </ul>
               
                <a 
                  href="https://github.com/"
                  className='py-2 px-4 rounded-lg bg-blue-500 cursor-pointer flex items-center justify-center text-white font-medium'>
                  View Code
                </a>
            </li>
        ))}
      </ul>
    </div>
    </>
  )
}

export default Recent
