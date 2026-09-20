import { createStore } from 'redux';
import counterReducer from './reducers/counter-reducer';
import { configureStore } from '@reduxjs/toolkit';


// Create a Redux store by passing the counterReducer to the createStore function.
// However, when using creatStore, we have to create a lot of boilerplate code, especially when dealing with 
// middleware and dev tools, or when we want to combine multiple reducers.
// To avoid this, we can use the configureStore function from the @reduxjs/toolkit library.

// const store = createStore(counterReducer);


// Redux Toolkit is a library that provides a set of tools to simplify the process of working with Redux.
// It includes a configureStore function that simplifies the process of creating a store, 
// and it also includes a createSlice function that simplifies the process of creating reducers and actions. 

const store = configureStore({
    reducer: {
        counter: counterReducer
    }
})

export default store;






