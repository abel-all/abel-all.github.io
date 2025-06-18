import React from 'react'
import Image from 'next/image'
import {certifications} from "@/data/certifications"

const CertifacationsSection = () => {
  return (
    <div id="certifications" className="flex flex-col gap-5 justify-center items-center">
        <div className="text-2xl font-medium text-foreground">
            Certifications
        </div>
        <div className="flex flex-col items-center justify-center gap-1 w-full">
            {certifications.map(({title, certifications}, index) => (
                <div key={index} className='flex flex-col gap-1 w-full'>
                    <div className='w-full text-center bg-borderColor py-4 font-semibold text-lg'>
                        {title}
                    </div>
                    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-4 gap-1 w-full'>
                        {certifications.map(({image, link, title}, index) => (
                            <a href={link} target="_blank" rel="noopener noreferrer" key={index} className="hover:bg-white group cursor-pointer transition-all duration-200 flex justify-between items-center px-4 gap-4 h-40 bg-borderColor">
                                <div className='relative w-32 h-32 flex-shrink-0'>
                                    <Image 
                                        fill
                                        sizes="128px"
                                        src={image} 
                                        className="rounded-3xl object-cover grayscale group-hover:grayscale-0 transition-all duration-200" 
                                        alt={title}
                                    />
                                </div>
                                <div className='flex-1 text-foreground group-hover:text-black font-medium text-lg'>
                                    {title}
                                </div>
                            </a>
                        ))}
                    </div>
                </div>
            ))}
      </div>
    </div>
  )
}

export default CertifacationsSection