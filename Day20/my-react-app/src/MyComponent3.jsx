import React, { useState, useRef, useEffect } from "react";


function MyComponent3() {

    const ref = useRef(0);

    useEffect(() => {
        ref.current = count;
    })

    function handleClick() {
        ref.current = ref.current + 1;
        console.log(ref.current);
    }

    return (
        <button onClick={handleClick}>Click me!</button>
    );
}

export default MyComponent3;