const initialState = {count: 0};

//Reducer function that takes the current state and an action, and returns a new state based on the action type
const counterReducer = (state = initialState, action) => {
    switch(action.type) {
        case 'INCREMENT':
            return {...state, count: state.count + 1};
        case 'DECREMENT':
            return {...state, count: state.count - 1};
        default:
            return state;
    }
};


export default counterReducer;