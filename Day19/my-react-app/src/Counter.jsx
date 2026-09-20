import { useState } from "react";

function Counter() {
    const [count, setCount] = useState(0);

    const incrementCount = () => {
        {/* 
        this is the updater function form
        we have to use it because the setstate is asynchronous
        sometimes the setstate can not be called multiple times at once
        Example: setCount(count + 1); it will only get the last one
        => if we write setCount(count + 1) three times, it will only get the last one
        
        => if we write setCount(prevCount => prevCount + 1) three times, it will run three times and update the state correctly
        => we don't need to depend on count variable (the current state value)
        */}
        setCount(prevCount => prevCount + 1);
        setCount(prevCount => prevCount + 1);
        setCount(prevCount => prevCount + 1);
    }

    const decrementCount = () => {
        setCount(prevCount => prevCount - 1);
        setCount(prevCount => prevCount - 1);
        setCount(prevCount => prevCount - 1);
    }

    const resetCount = () => {
        setCount(0);
    }

    return (
        <>
            <div className="counter-container">
                <h2 className="countDisplay">{count}</h2>
                <button className="counterButton" onClick={incrementCount}>+</button>
                <button className="counterButton" onClick={decrementCount}>-</button>
                <button className="counterButton" onClick={resetCount}>Reset</button>
            </div>
        </>
    )



}

export default Counter;
