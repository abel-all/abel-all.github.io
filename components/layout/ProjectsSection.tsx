import React, { Fragment } from 'react'
import CustomButton from '../CustomButton'
import Image from 'next/image'
import cub3dImg from "@/public/projects/cub3d.png"

const projectsCardDetails = [
    {title: "Cub3d", category: "C | Raycasting", 
    description: "Developed, with a team of 2, a 3D game inspired by the world-famous eponymous 90's game, which was one of the first FPS games ever. The project involved creating a dynamic view inside a maze, in which the player has to find their way.", 
    image: cub3dImg},
    // {title: "", category: "", description: "", image: ""},
    // {title: "", category: "", description: "", image: ""},
    // {title: "", category: "", description: "", image: ""},
]

const ProjectsSection = () => {

  return (
    <div id="teckStack" className="flex flex-col gap-5 justify-center items-center">
        <div className="text-2xl font-medium text-foreground">
            Projects I have worked on
        </div>
        <div className='project-cards-container'>
            {projectsCardDetails.map(({title, category, description, image}, index) => (
                <div key={index} className='bg-red-600 max-w-5xl h-[34rem] flex max-md:flex-col justify-between'>
                    <div className='card-content flex flex-col justify-between'>
                        <div className='card-title-category'>
                            <div className='card-title'>
                                {title}
                            </div>
                            <span className='card-category'>
                                {category}
                            </span>
                        </div>
                        <div className='card-description'>
                            {description}
                        </div>
                        <CustomButton title="see project"/>
                    </div>
                    <Image height={550} className="max-w-[450px]" src={image} alt={title}/>
                </div>
            ))}
        </div>
    </div>
  )
}

export default ProjectsSection