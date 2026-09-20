import React, { useContext } from "react"
import { UserContext } from "./ComponentA"
function ComponentD() {

    const userData = useContext(UserContext);

    return (
        <div className="box">
            <h1>ComponentD</h1>
            <h2>User: {userData}</h2>
        </div>
    );
}

export default ComponentD;