'use client'
import Image from 'next/image'
import React, { useEffect, useState } from 'react'
import cub3dImg from "@/public/projects/cub3d.png"

const educations = [
    {school: "42", field: "cs"},
    {school: "42", field: "cs"},
]

const EducationSection = () => {

    const [isNextSchool, setIsNextSchool] = useState<boolean>(false)

    const handleSchool1Click = () => {
        setIsNextSchool(false)
    }

    const handleSchool2Click = () => {
        setIsNextSchool(true)
    }

    useEffect(() => {
        const interval = setInterval(() => {
            setIsNextSchool(prev => !prev)
        }, 5000)
    
        return () => clearInterval(interval)
    }, [])

  return (
    <div id="education" className="flex flex-col gap-5 justify-center items-center w-full">
        <div className="text-2xl font-medium text-foreground">
            Education
        </div>
        <div className='flex items-center justify-center gap-10 w-full'>
            <div className='relative h-96 w-72 max-md:hidden'>
                {!isNextSchool ? 
                    <Image 
                        src={cub3dImg}
                        alt='test'
                        fill
                        sizes='(max-width: 768px) 100vw, 208px'
                    />
                : 
                    <Image 
                        src={cub3dImg}
                        alt='test'
                        fill
                        sizes='(max-width: 768px) 100vw, 288px'
                    />
                }
            </div>
            <div className='flex flex-col gap-1'>
                <div onClick={handleSchool1Click} className={`relative transition-all duration-500 cursor-pointer w-72 ${!isNextSchool ? "h-[10rem]" : "h-[6rem]"} bg-borderColor flex flex-col gap-5 justify-center px-5`}>
                    <div className='text-2xl font-bold'>
                        42
                    </div>
                    {!isNextSchool && 
                    <>
                        <div className='text-xl font-medium'>
                            test 1
                        </div>
                        <div className='absolute left-0 top-0'>
                            <div className="w-1 h-[10rem] bg-transparent relative overflow-hidden">
                                <div className='w-full h-full absolute top-[-100%] bg-[#3EADC8] slide-in'></div>
                            </div>
                        </div>
                    </>
                    }
                </div>
                <div onClick={handleSchool2Click} className={`relative transition-all duration-500 cursor-pointer w-72 ${isNextSchool ? "h-[10rem]" : "h-[6rem]"} bg-borderColor flex flex-col gap-5 justify-center px-5`}>
                    <div className='text-2xl font-bold'>
                        faculty
                    </div>
                    {isNextSchool && 
                        <>
                        <div className='text-xl font-medium'>
                            test 2
                        </div>
                        <div className='absolute left-0 top-0'>
                            <div className="w-1 h-[10rem] bg-transparent relative overflow-hidden">
                                <div className='w-full h-full absolute top-[-100%] bg-[#3EADC8] slide-in'></div>
                            </div>
                        </div>
                    </>
                    }
                </div>
            </div>
        </div>
    </div>
  )
}

export default EducationSection