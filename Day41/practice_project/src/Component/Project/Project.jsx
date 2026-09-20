import './Project.css'

function Project() {

  const projects = [
    {
      id: 1,
      title: "Project 1",
      description: "A web application built using React and NodeJs",
      link: "#"
    },
    {
      id: 2,
      title: "Project 2",
      description: "An ecommerce platform built using Django",
      link: "#"
    },
    {
      id: 3,
      title: "Project 3",
      description: "A mobile application built using React Native",
      link: "#"
    }
  ]

    return(
    <section id = "project" className='project-section'>
      <h2>Projects</h2>
      <div className='project-list'>
        {
          projects.map((project, index) => {
            return(
              <div key = {index} className='project-item'>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <a href = {project.link}>View Project</a>
              </div>
            )
          })
        }
      </div>
    </section>
    );
}


export default Project;