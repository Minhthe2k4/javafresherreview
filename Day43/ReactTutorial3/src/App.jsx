import { useContext, useState, createContext } from "react"; //These hooks are called in-built hooks
import ComponentA from "./ComponentA";
import GlobalComponent from "./GlobalComponent";
import useCounter from "./useCounter";

// Before using Provider
// Create and export the Context (must be outside the component)
// export const themeContext = createContext("light");
export const themeContext = createContext("green");

function App() {
  // Prop drilling is the process of passing data or function over many components
  // to reach the desired component
  // It is a common problem in React applications

  // Example of prop drilling
  // - App has Theme
  //   - ComponentA(don't need to use Theme)
  //     - ComponentB(don't need to use Theme)
  //       - ThemedComponent needs Theme

  // The problem is that ComponentA and ComponentB don't need to use Theme
  // But they are still passing the Theme to the next component

  // Solution is to useContext()

  // 1. Create a Context
  // Must use provider to operate
  // Note: defaultValue is not mandatory
  // const myContext = createContext(defaultValue);

  //2 Consume the Context
  // const contextValue = useContext(myContext);

  // 3. Provide the Context
  // The Provider component is used to provide the context value to its children
  // The context value is only accessible to the components wrapped by the provider
  // <myContext.Provider value={value}>
  //          {children}
  // </myContext.Provider>
  // The value prop can be any value, including objects, arrays, or functions

  // Update the value of context
  // const [theme, setTheme] = useState("green");
  // const [inputValue, setInputValue] = useState("");

  // const handleInputChange = (e) => {
  //   setInputValue(e.target.value);
  // };

  // const handleThemeChange = () => {
  //   setTheme(inputValue);
  // };

  // Custom Hooks in React are functions that let you reuse logic across multiple components
  // Start with "use"
  const { count, increment, decrement, reset } = useCounter();

  return (
    <>
      {/* <div style={{ border: "2px solid black", padding: "10px" }}>
        <h1>App</h1>
        <ComponentA />
      </div> */}

      {/* Using Provider */}
      {/* <themeContext.Provider value="dark">
        <div style={{ border: "2px solid black", padding: "10px" }}>
          <h1>App</h1>
          <ComponentA />
        </div>
      </themeContext.Provider> */}

      {/* Update the value of context */}
      {/* This GlobalComponent will not be updated as it is outside the provider */}
      {/* <GlobalComponent /> */}

      {/* <themeContext.Provider value={theme}>
        <div style={{ border: "2px solid black", padding: "10px" }}>
          <h1>App</h1>
          <input
            type="text"
            placeholder="Enter theme"
            value={inputValue}
            onChange={handleInputChange}
          />
          <button onClick={handleThemeChange}>Change Theme</button>
          <ComponentA />
        </div>
      </themeContext.Provider> */}

      <div>
        <h2>Count: {count}</h2>
        <button onClick={increment}>Increment</button>
        <button onClick={decrement} disabled={count === 0}>
          Decrement
        </button>
        <button onClick={reset}>Reset</button>
      </div>
    </>
  );
}

export default App;
