import ComponentB from "./ComponentB";
import { useState } from "react";
import { createContext } from "react";

//useContext(Object) = React hook that lets you share a 
//                       context (data) with multiple components
//                       without having to pass props down manually at every level
//                       It's used for state management and theming

//Provider component -> is used to provide the context to its children components
// 1. Import {createContext} from 'react'
// 2. export const MyContext = createContext()
// 3. <MyContext.Provider value={value}>
//          <Child/>
// </MyContext.Provider>


//Consumer component -> is used to consume the context
//1.  import React, {useContext} from 'react'
//    import {MyContext} from '...' (Context name same)
//2.  const value = useContext(MyContext)

export const UserContext = createContext();

function ComponentA() {

    const [user, setUser] = useState("BroCode");

    return (
        <div className="box">
            <h1>ComponentA</h1>
            <h2>User: {user}</h2>
            <UserContext.Provider value={user}>
                <ComponentB></ComponentB>
            </UserContext.Provider>
        </div>
    );
}

export default ComponentA;