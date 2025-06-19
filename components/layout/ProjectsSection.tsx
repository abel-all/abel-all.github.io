import React from 'react'
import CustomButton from '../CustomButton'
import Image from 'next/image'
import {projectsCardDetails} from "@/data/projects"

const ProjectsSection = () => {
   return (
    <div id="projects" className="flex flex-col gap-5 justify-center items-center">
        <div className="text-2xl font-medium text-foreground">
            Projects I have worked on
        </div>
        <div className='project-cards-container  h-[34rem] max-md:h-[42rem] w-full relative overflow-y-auto scrollbar-hidden'>
            <div className='flex flex-col gap-[9.125rem] items-center justify-center'>
                {projectsCardDetails.map(({title, category, description, image, top, link}, index) => (
                    <div key={index} className={`bg-borderColor text-white  border-t-2 border-black w-full max-w-5xl min-h-[34rem] flex max-md:flex-col justify-between overflow-hidden sticky ${top}`}>
                        <div className='card-content flex top flex-col justify-between px-10 max-md:px-6 py-14 max-md:py-10 flex-1 min-w-0'>
                            <div className='text-blue-100 card-title-category mb-6'>
                                <div className='card-title text-5xl max-md:text-4xl mb-2 font-extrabold'>
                                    {title}
                                </div>
                                <span className='card-category text-sm max-md:text-xs'>
                                    {category}
                                </span>
                            </div>
                            <div className='flex flex-col gap-4'>
                                <div className='card-description text-xl max-md:text-lg leading-relaxed font-medium'>
                                    {description}
                                </div>
                                <CustomButton classeNames={`border-white hover:bg-blue-100 text-foreground hover:text-black`} title="see project" redirectLink={link}/>
                            </div>
                        </div>
                        
                        <div className='relative flex-shrink-0 w-full md:w-[450px] h-64 md:h-auto'>
                            <Image 
                                src={image} 
                                alt={title}
                                fill
                                className="object-cover"
                                sizes="(max-width: 768px) 100vw, 450px"
                            />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </div>
  )
}

export default ProjectsSection