export const increment = () => {
    return (
        {
            type: 'INCREMENT' //type property is a string that describes the action being performed. It is used by the reducer to determine how to update the state.
        } 
    );
}


export const decrement = () => {
    return (
        {
            type: 'DECREMENT' //type property is a string that describes the action being performed. It is used by the reducer to determine how to update the state.
        } 
    );
}