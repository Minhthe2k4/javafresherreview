import './AboutMe.css'

function AboutMe() {

  const name = "John Doe";
  const profession = "Software development";

    return(
      <section id = "about" className='about-section'>
        <h2>About Me</h2>
        <p>Hello! I'm {name}, a passionate {profession}. I love building web application that helps users to have a good experience</p>
      </section>
    );
}

export default AboutMe;