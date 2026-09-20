// import Header from "./Header"
// import Footer from "./Footer"
// import Food from "./Food"
import Card from "./Card"
import Button from "./buttons/Button"
import Student from "./Student"
import UserGreeting from "./UserGreeting";
import List from "./List";
import ProfilePicture from "./ProfilePicture";
import MyComponent from "./MyComponent";
import Counter from "./Counter";
import ColorPicker from "./ColorPicker";
import MyComponent2 from "./MyComponent2";
import ComponentA from "./ComponentA";
import ComponentB from "./ComponentB";
import ComponentC from "./ComponentC";

//Style React Component:
//1. External CSS
//2. Modules = create a folder containing .jsx file and style .css file => Import by using {}: import style from './buttons/Button.module.css'
//3. Inline CSS



//props= read-only properties that are shared between components
//       a parent component can send data to a child component using props
//       in the child component, we use {} to get the props
//Syntax: <Component prop1="value1" prop2="value2" />



//defaultProps = default values for props in case they are not
//               passed from the parent component
//               name = "Guest"



//propTypes = a mechanism that ensures the props passed to a component are of 
// the correct type and format


//conditional rendering = allows you to control what gets rendered
//                        in your application based on certain conditions
//                        (show, hide, or change component)



//Click event: An interaction when a user clicks on a specific element.
//              we can respond to clicks by passing a callback function to the onClick event handler.



//React Hooks: Special functions that allows functional components
//              to use React features without writing class components (React v16.8)
//              e.g., useState, useEffect, useContext, useReducer, useCallback....


//useState() = A react hook that allows the creation of a stateful variable
//             AND a setter function to update its value in the virtual DOM
//             Syntax: const [state, setState] = useState(initialValue)
//             Return Array with 2 elements: [value, setValue]


//onChange = event handler used primarily with form elements
//             like <input>, <select>, <textarea>, etc.
//             It listens for changes in the input value changes


//updater function = A function passed as an argument to setState() usually
//                   ex. setYear(year + 1)
//                   Allow for safe updates based on the previous state
//                   Used with multiple state updates and asynchronous functions
//                   Good practice to use updater functions


//useEffect = A react hook that tells React do some code when (pick one):
//              1. Component Loads (first render)
//              2. Component Rerenders (every time)
//              3. Component Unmounts (removed from DOM)
//              4. Specific State/Props Change (dependency array)
//              5. Never Rerenders (empty dependency array)

// useEffect(function, [dependency array])

// 1. useEffect(() => {}) //Runs after every re-render
// 2. useEffect(() => {}, []) //Runs only once (on mount)
// 3. useEffect(() => {}, [state]) //Runs when state changes
// 4. useEffect(() => {}, [state1, state2]) //Runs when state1 or state2 changes


// Uses:
//1. Data fetching
//2. DOM manipulation
//3. Event listeners
//4. Cleanup functions
//5. Timers (setTimeout, setInterval)
//6. API calls
//7. Logging
//8. Performance optimization
//9. Caching
//10. State management
//11. Subscription
//12. Resource cleanup



//useContext(Object) = React hook that lets you share a 
//                       context (data) with multiple components
//                       without having to pass props down manually at every level
//                       It's used for state management and theming

//Provider component
// 1. Import {createContext} from 'react'
// 2. export const MyContext = createContext()
// 3. <MyContext.Provider value={value}>
//          <Child/>
// </MyContext.Provider>


//Consumer component
//1.  import React, {useContext} from 'react'
//    import {MyContext} from '...' (Context name same)
//2.  const value = useContext(MyContext)


//useRef() = "use Reference" does not cause re-render when its value changes.
//            when you want a component to remember some value but you don't 
//            want to cause re-render when its value changes => use useRef() not useState()

// syntax: const ref = useRef(initalValue)
//         ref.current = newValue

//            1. Accessing/Interacting with DOM elements
//            2. Handling focus, animations and translations
//            3. Managing timers and intervals








function App() {

  // const fruits = [
  //   {
  //     id: 1,
  //     name: "apple",
  //     quantity: 5
  //   },
  //   {
  //     id: 2,
  //     name: "orange",
  //     quantity: 3
  //   },
  //   {
  //     id: 3,
  //     name: "banana",
  //     quantity: 7
  //   },
  //   {
  //     id: 4,
  //     name: "coconut",
  //     quantity: 2
  //   },
  // ]


  // const vegetables = [
  //   {
  //     id: 1,
  //     name: "Broccoli",
  //     quantity: 5
  //   },
  //   {
  //     id: 2,
  //     name: "Carrot",
  //     quantity: 3
  //   },
  //   {
  //     id: 3,
  //     name: "Spinach",
  //     quantity: 7
  //   },
  //   {
  //     id: 4,
  //     name: "Potato",
  //     quantity: 2
  //   },
  // ]

  //Use <></> to enclose elements together
  return (
    <>
      {/* <Header></Header>
      <Food></Food>
      <Footer></Footer> */}
      {/* <Card></Card>
      <Button></Button> */}

      {
        /*
           In this situation, App is considered as a PARENT COMPONENT and Student is a CHILD COMPONENT

           We can define data in the parent component and pass it to the child component using props

           Ex: <Student age={22} />
               => In this case, 22 is a value of the "age" prop
               => In the Student component, we can access this prop using props.age
               => age in here, we can change whatever we want (property name)
        */
      }
      {/* <Student name="John" age={19} isStudent={true} />
      <Student name="Patrick" age={29} isStudent={false} />
      <Student name="Bob" age={39} isStudent={false} />
      <Student name="William" age={49} isStudent={true} />
      <Student /> */}

      {/* <UserGreeting isLoggedIn={true} ></UserGreeting> */}
      {/* <List items={fruits} category="Fruits" /> */}

      {/* Add if conditions */}
      {/* {
        fruits.length > 0 ? <List items={fruits} category="Fruits" /> : <p>No Fruits to Display</p>}
      <List items={vegetables} category="Vegetables" /> */}

      {/* <Button></Button> */}

      {/* <ProfilePicture></ProfilePicture> */}

      {/* <MyComponent></MyComponent> */}

      {/* <Counter></Counter> */}

      {/* <MyComponent></MyComponent> */}
      {/* 
      <ColorPicker></ColorPicker> */}

      {/* <MyComponent ></MyComponent> */}

      {/* <MyComponent2></MyComponent2> */}

      <ComponentA></ComponentA>





    </>
  );

}

export default App;
