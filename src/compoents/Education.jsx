import React from 'react'

 export const Education = () => {
    const Education = [
        {
        id:1,
        name:"Bachelor of Computer Application",
        college:"Lucknow public college professional studies",
        year:"2026",
        description:"Currently I am in my 3rd year ",
        duration:"2023-2026",
    },
{
    id:2,
    name:"Master of Computer Application",
    college:"Lucknow public college professional studies",
    year:"2027",
    description:"Coming soon",
    duration:"2027-2029x",
},
];

  return (
    <>
    <div className='flex flex-col items-center justify-center w-2/3 mx-auto' id="Education"> 
    <h1 className='my-10 text-3xl font-bold text-center text-gray-700'>Qualification</h1>
    <div className='relative w-full'>

  <div className='absolute left-1 top-1- h-full w-[2px] bg-gray-500'></div>

        {Education?.map((item) => (
            <div className='my-4'>
                <div className='relative w-[10px] h-[10px] rounded-full top-5 bg-gray-500 left-4 hover:bg-amber-600'></div>
                <button className='py-1 px-9 text-lg bg-gray-400 border-0 rounded-xl font-medium text-gray-50 hover:bg-amber-600 hover:scale-105'>{item.year}</button>
                <h2 className='my-1 px-3 text-xl font-bold text-start text-gray-700'>{item.name}</h2>
                <p className='py-1 px-3'>{item.description}</p>
                <div className='text-gray-500 font-medium'>
                    <span className='px-2'>{item.college}</span>
                    <span className='px-1'>{item.duration}</span>
                </div>
            </div>
        ))}
    </div>
  </div>
    </>
  )
}

export default Education
