import React, { Fragment } from 'react'
import lvel42 from "@/public/42level10.png"
import Image from 'next/image'

const certifications = [
    {
        title: "from 42",
        certifications: [
            {image: lvel42, title: "42 dev"},
            {image: lvel42, title: "42 dev"},
            {image: lvel42, title: "42 dev"},
        ]
    },
    {
        title: "from 42",
        certifications: [
            {image: lvel42, title: "42 dev"},
        ]
    },
]

const CertifacationsSection = () => {
  return (
    <div id="certifications" className="flex flex-col gap-5 justify-center items-center">
        <div className="text-2xl font-medium text-foreground">
            Certifications
        </div>
        <div className="flex flex-col items-center justify-center gap-2 w-full">
            {certifications.map(({title, certifications}, index) => (
                <div key={index} className='flex flex-col gap-1 w-full'>
                    <div className='w-full text-center bg-borderColor py-4 font-semibold text-lg'>
                        {title}
                    </div>
                    <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-1 w-full'>
                        {certifications.map(({image, title}, index) => (
                            <div key={index} className="group cursor-pointer flex justify-center items-center gap-2 h-28 bg-borderColor">
                                <Image src={image} className="grayscale group-hover:grayscale-0 transition-all duration-200 w-20 h-20" alt={title}/>
                                <div className='text-foreground font-medium text-lg'>
                                    {title}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            ))}
      </div>
    </div>
  )
}

export default CertifacationsSection