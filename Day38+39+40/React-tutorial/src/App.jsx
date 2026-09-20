import './App.css'

// JSX is a syntax extension for javascript that looks like HTML

// It allows you to write HTML-like code within JavaScript, which React
// then transforms into JavaScript objects

// Note:
// 1: You can embed any valid js expression inside {}
// 2: JSX attributes use camelCase syntax


// Conditional rendering is used when you want to render different UI elements
// based on certain situations

function App() {

  //You can also write save HTML code in a variable
  // const element = <h1>Hello world</h1>

  // function Alert() {
  //   alert("Hello");
  // }

  // const name = "Alice";

  // const isLoggedIn = false;

  // if(isLoggedIn) {
  //   return <h1>Welcome back, {name}</h1>
  // } else {
  //   return <h1>Please log in</h1>
  // }

  // Use ternary operator
  // const element = <h1>
  //   {isLoggedIn ? <h1>Welcome back, {name}</h1> : <h1>Please sign in</h1>}
  // </h1>

  // const messages = ["1"];

  // Use AND operator
  // If the first condition is true, the second condition will be evaluated
  // If the first condition is false, the second condition will not be evaluated
  // const result = messages.length > 0 && <h1>You have {messages.length} messages</h1>
  

  // function WelcomeMessage(name) {
  //   return <h1>Hello, {name}</h1>
  // }



  // function Greeting(isMorning) {
  //   if(isMorning) {
  //     return <h1>Good morning</h1>
  //   } else {
  //     return <h1>Good Evening</h1>
  //   }
  // }

  // const now = new Date();

  // const isMorning = now.getHours() < 12;



  // function showAlert(condition, message) {
  //   if(condition) {
  //     return <div>{message}</div>
  //   }
  //   return null;
  // }



  function AlertBox(message) {
    return <div className='alertBox'>{message}</div>
  }

    function showAlert(condition, message) {
    if(condition) {
      return AlertBox(message)
    }
    return null;
  }

  return (
        <div>
          {/* <h1 className='helloWorld'>Hello my world</h1>
          {6 + 6}
          <p>Hi, {name}</p>
          <p>How are you</p> */}
          {/* when using style, the correct syntax: style = {{ properties...}} */}
          {/* <button style = {{borderRadius: '10%', backgroundColor: 'green', color: 'white'}}>Click me</button> */}
          {/* {element} */}


          {/* <button onClick={Alert}>Alert Me!</button> */}

          {/* <button onClick={() => alert("Hello from arrow function")}>Alert Me!</button>

          <img src = "https://placehold.net/default.svg" width = "100px" height= "100px" alt='Dynamic image'></img> */}
          
          {/* {element} */}

          {/* {result} */}

          {/* {WelcomeMessage("Alice")}
          {WelcomeMessage("Bob")} */}

          {/* {Greeting(isMorning)} */}
          
          {showAlert(true, "This is important")}

        </div>
  )
}

export default App
