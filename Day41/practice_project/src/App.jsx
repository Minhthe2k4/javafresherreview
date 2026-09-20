import AboutMe from './Component/AboutMe/AboutMe';
import './App.css'
import Project from './Component/Project/Project'
import Contact from './Component/Contact/Contact';
import Header from './Component/Header/Header';
import Footer from './Component/Footer/Footer';

function App() {
  return (
   <div className = "App">
      <Header />
      <AboutMe />
      <Project />
      <Contact />
      <Footer />
   </div>
  )
}

export default App
