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
import ToDoList from "./ToDoList";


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

      <ToDoList></ToDoList>






    </>
  );

}

export default App;
