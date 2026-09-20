import './App.css'
import Counter from './Counter'
import StateChangeConfirm from './StateChangeConfirm'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

function App() {
  
  // In order to use Redux, first we need to create a store. 
  // A store is an object that holds the state of the application. 
  // It is created using the createStore function from the redux library. 
  // The createStore function takes a reducer as an argument.
  //  A reducer is a function that takes the current state and an action as arguments and returns a new state.

  return (
    // <Router>
    //   <Routes>
    //     <Route path="/" element={<Counter />} />
    //     <Route path="/confirm" element={<StateChangeConfirm />} />
    //   </Routes>
    // </Router>

    <>
      <Counter />
      <StateChangeConfirm />
    </>
  )
}

export default App
