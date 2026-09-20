import { useState, useEffect } from "react";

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

function MyComponent2() {

    // const [count, setCount] = useState(0);
    // const [color, setColor] = useState("green");
    const [width, setWidth] = useState(window.innerWidth);
    const [height, setHeight] = useState(window.innerHeight);

    function handleResize() {
        setWidth(window.innerWidth);
        setHeight(window.innerHeight);
    }


    useEffect(() => {
        window.addEventListener("resize", handleResize);
        console.log("Added")

        //Remove event listener on unmount (component cleanup)
        return () => {
            window.removeEventListener("resize", handleResize);
            console.log("Removed")
        }
    }, []);

    useEffect(() => {
        document.title = `Window Size: ${width} x ${height}`;
    }, [width, height])

    //Update document title when count changes:
    // useEffect(() => {
    //     document.title = `Count: ${count}`;
    // })

    //Dependency Array ( [] )
    //run once on mount and clean up on unmount
    // useEffect(() => {
    //     document.title = `Count: ${count}`;
    // }, [])

    //Dependency Array with Value // Runs on mount + when value changes
    // useEffect(() => {
    //     document.title = `Count color: ${count} ${color}`;
    // }, [count, color])


    // function addCount() {
    //     setCount(prevCount => prevCount + 1);
    // }

    // function changeColor() {
    //     setColor(c => c === "green" ? "red" : "green")
    // }


    return (
        <>
            {/* <p style={{ color: color }}>Count: {count}</p>
            <button onClick={addCount}>Add</button>
            <button onClick={changeColor}>Change Color</button> */}

            <p>Window {width} x {height}</p>
        </>
    );
}


export default MyComponent2;