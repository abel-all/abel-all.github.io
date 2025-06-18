'use client'
import Image from 'next/image'
import React, { useEffect, useState } from 'react'
import fpk from "@/public/edu/fpk.jpg"
import school1337 from "@/public/edu/1337.jpg"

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
            <div className='relative h-[28rem] w-96 max-md:hidden'>
                {!isNextSchool ? 
                    <Image 
                        className='object-cover'
                        src={fpk}
                        alt='test'
                        fill
                        sizes='(max-width: 768px) 100vw, 208px'
                    />
                : 
                    <Image 
                        className='object-cover'
                        src={school1337}
                        alt='test'
                        fill
                        sizes='(max-width: 768px) 100vw, 288px'
                    />
                }
            </div>
            <div className='flex flex-col gap-1'>
                <div className='flex w-98 max-md:w-full'>
                    <div onClick={handleSchool1Click} className={`relative transition-all duration-500 cursor-pointer w-full ${!isNextSchool ? "h-[10rem]" : "h-[6rem]"} flex flex-col gap-5 justify-center px-10`}>
                        <div className='text-2xl max-sm:text-xl font-bold'>
                            1337 Coding School
                        </div>
                        {!isNextSchool && 
                        <>
                            <div className='text-xl max-sm:text-lg font-medium opacity-80'>
                                Software Engineering
                            </div>
                            <div className='absolute left-0 top-0'>
                                <div className="w-2 h-[10rem] bg-borderColor relative overflow-hidden">
                                    <div className='w-full h-full absolute top-[-100%] bg-[#3EADC8] slide-in'></div>
                                </div>
                            </div>
                        </>
                        }
                    </div>
                </div>
                <div className='flex w-98 max-md:w-full'>
                    <div onClick={handleSchool2Click} className={`relative transition-all duration-500 cursor-pointer w-full ${isNextSchool ? "h-[10rem]" : "h-[6rem]"} flex flex-col gap-5 justify-center px-10`}>
                        <div className='text-2xl max-sm:text-xl font-bold'>
                            University Sultan Moulay Slimane
                        </div>
                        {isNextSchool && 
                            <>
                            <div className='text-xl max-sm:text-lg font-medium opacity-80'>
                                Physical Science
                            </div>
                            <div className='absolute left-0 top-0'>
                                <div className="w-2 h-[10rem] bg-borderColor relative overflow-hidden">
                                    <div className='w-full h-full absolute top-[-100%] bg-[#3EADC8] slide-in'></div>
                                </div>
                            </div>
                        </>
                        }
                    </div>

                </div>
            </div>
        </div>
    </div>
  )
}

export default EducationSection