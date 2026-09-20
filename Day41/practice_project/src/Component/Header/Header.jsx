import './Header.css'

function Header() {

  const name = "John Doe";
  const profession = "Software development";

    return(
        <header className = "Header">
        {/* Header section */}
        <h1>{name}</h1>
        <p>{profession}</p>
        <nav>
          <a href='#about'>About</a>
          <a href='#project'>Project</a>
          <a href='#contact'>Contact</a>
        </nav>
      </header>
    );
}

export default Header