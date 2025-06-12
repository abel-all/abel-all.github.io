import React from 'react'

const projectsCardDetails = [
    {title: "", description: "", image: "", buttonTitle: ""},
    {title: "", description: "", image: "", buttonTitle: ""},
    {title: "", description: "", image: "", buttonTitle: ""},
    {title: "", description: "", image: "", buttonTitle: ""},
]

const ProjectsSection = () => {

  return (
    <div>
        <div>
            Projects I have worked on
        </div>
        <div>
            {projectsCardDetails.map(({title, description, image, buttonTitle}, index) => (
                <div>
                    
                </div>
            ))}
        </div>
    </div>
  )
}

export default ProjectsSection