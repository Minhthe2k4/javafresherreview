import { useSelector, useDispatch } from 'react-redux';
import { increment, decrement } from './store/actions/action';



/*
    useSelector: This hook allows you to extract data from the Redux store state. 
    It takes a selector function as an argument, which is called with the entire Redux store state and returns the part of the state that you want to use in your component.


    useDispatch: This hook returns a reference to the dispatch function from the Redux store.
    You can use it to dispatch actions as needed. 
    It is used to send actions to the Redux store, which will then be processed by the reducers to update the state.

*/



const Counter = () => {
   
    const count = useSelector((state) => state.counter.count); //useSelector hook is used to access the current count value from the Redux store. 
    // The state parameter represents the entire Redux store state, and we are selecting the count property from it.

    const dispatch = useDispatch(); //useDispatch hook is used to get the dispatch(send something) function from the Redux store.


    return (
        <div>
            <h2>Count in counter component: {count}</h2>
            <button onClick={() => dispatch(increment())}>Increment</button> {/* When the button is clicked, it dispatches an action of type 'INCREMENT' to the Redux store. */}
            <button onClick={() => dispatch(decrement())}>Decrement</button> {/* When the button is clicked, it dispatches an action of type 'DECREMENT' to the Redux store. */}
        </div>
    )
}

export default Counter;