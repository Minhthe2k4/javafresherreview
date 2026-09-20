const initialState = {
    isLoading: false,
    errorMessage: null
};

export const errorReducer = (state=initialState, action) => {
    switch(action.type) {
        case "IS_LOADING":
            return {
                ...state,
                isLoading: action.payload ?? true,
                errorMessage: null
            };
        case "IS_ERROR":
            return {
                ...state,
                isLoading: false,
                errorMessage: action.payload
            };
        default:
            return state;
    }
}