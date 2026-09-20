import { configureStore } from '@reduxjs/toolkit'
import postReducer from './reducers/post-reducer.js'


export const store = configureStore({
    reducer: {
        posts: postReducer
    },

    initialState: initialState
})