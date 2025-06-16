import React, { Fragment } from 'react'
import CustomButton from '../CustomButton'
import Image from 'next/image'
import cub3dImg from "@/public/projects/cub3d.png"

const projectsCardDetails = [
    {
        title: "Cub3d", 
        category: "C | Raycasting",
        description: "Developed, with a team of 2, a 3D game inspired by the world-famous eponymous 90's game, which was one of the first FPS games ever. The project involved creating a dynamic view inside a maze, in which the player has to find their way.",
        image: cub3dImg,
        bgColor: "bg-borderColor",
        textColor: "text-white",
        top: "top-0"
    },
    {
        title: "Cub3d", 
        category: "C | Raycasting",
        description: "Developed, with a team of 2, a 3D game inspired by the world-famous eponymous 90's game, which was one of the first FPS games ever. The project involved creating a dynamic view inside a maze, in which the player has to find their way.",
        image: cub3dImg,
        bgColor: "bg-borderColor",
        textColor: "text-white",
        top: "top-[20px]"
    },
    {
        title: "Cub3d", 
        category: "C | Raycasting",
        description: "Developed, with a team of 2, a 3D game inspired by the world-famous eponymous 90's game, which was one of the first FPS games ever. The project involved creating a dynamic view inside a maze, in which the player has to find their way.",
        image: cub3dImg,
        bgColor: "bg-borderColor",
        textColor: "text-white",
        top: "top-[40px]"
    },
    {
        title: "Cub3d", 
        category: "C | Raycasting",
        description: "Developed, with a team of 2, a 3D game inspired by the world-famous eponymous 90's game, which was one of the first FPS games ever. The project involved creating a dynamic view inside a maze, in which the player has to find their way.",
        image: cub3dImg,
        bgColor: "bg-borderColor",
        textColor: "text-white",
        top: "top-[60px]"
    },
]

const ProjectsSection = () => {
   return (
    <div id="projects" className="flex flex-col gap-5 justify-center items-center">
        <div className="text-2xl font-medium text-foreground">
            Projects I have worked on
        </div>
        <div className='project-cards-container  h-[38.125rem] w-full relative overflow-y-auto scrollbar-hidden'>
            <div className='flex flex-col gap-[4.875rem] items-center justify-center'>
                {projectsCardDetails.map(({title, category, description, image, bgColor, textColor, top}, index) => (
                    <div key={index} className={`${bgColor} ${textColor} max-w-5xl min-h-[34rem] flex max-md:flex-col justify-between overflow-hidden sticky ${top}`}>
                        <div className='card-content flex top flex-col justify-between px-10 max-md:px-6 py-14 max-md:py-10 flex-1 min-w-0'>
                            <div className='card-title-category mb-6'>
                                <div className='card-title text-5xl max-md:text-4xl mb-2 font-extrabold'>
                                    {title}
                                </div>
                                <span className='card-category text-sm max-md:text-xs bg-white/20 px-3 py-1 rounded-full'>
                                    {category}
                                </span>
                            </div>
                            <div className='flex flex-col gap-2'>
                                <div className='card-description text-xl max-md:text-lg leading-relaxed font-medium'>
                                    {description}
                                </div>
                                <CustomButton title="see project"/>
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