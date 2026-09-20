export const fetchPostsRequest = () => {
    return (
        {
            type: 'FETCH_POSTS_REQUEST',
        }
    )
}

export const fetchPostSuccess = (posts) => {
    return (
        {
            type: 'FETCH_POSTS_SUCCESS',
            payload: posts // The payload property is used to pass the data (in this case, the posts) to the reducer. The reducer will then use this data to update the state of the store.
        }
    )
}

export const fetchPostFailure = (error) => {
    return (
        {
            type: 'FETCH_POSTS_FAILURE',
            payload: error // The payload property is used to pass the error message to the reducer. The reducer will then use this data to update the state of the store.
        }
    )
}


export const fetchPosts = () => async (dispatch) => {
     
    // Dispatch the fetchPostsRequest action to indicate that the request is starting - Manage loading state
    dispatch(fetchPostsRequest());

    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts');

        if(!response.ok) {
            throw new Error('Network response was not ok');
        }

        const data = await response.json();

        // Dispatch the fetchPostsSuccess action with the fetched posts as payload if the request is successful
        dispatch(fetchPostSuccess(data));

    } catch (error) {

        //Dispatch the fetchPostsFailure action with the error message as payload if the request fails
        dispatch(fetchPostFailure(error.message));
    }
}