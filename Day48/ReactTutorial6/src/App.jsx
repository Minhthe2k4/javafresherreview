import "./App.css";
import Home from "./Home";
import About from "./About";
import Contact from "./Contact";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

//Browser Router: the base component that will enable routing in our react application
// -> it's a component that monitors the brower's address bar

//Routes: it's a component that will group all our routes

//Route: it's a component that will define a specific route to a specific component

function App() {
  //Routing enables navigation between different pages
  // or components without reloading the entire page

  // - User experience
  // - Component Seperation
  // - URL Management

  /*

       / -> Home
       /about -> About
       /contact -> Contact
n4
  */
  return (
    <Router>
      <nav className="bg-amber-200">
        <ul>
          <li>
            {/* Link is a component that will enable navigation between different pages
                or components without reloading the entire page
            */}
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/about">About</Link>
          </li>
          <li>
            <Link to="/contact">Contact</Link>
          </li>
        </ul>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App;
