const initialState = {
    products: null,
    categories: [],
    pagination: {}
};

export const productReducer = (state=initialState, action) => {

    switch(action.type) {
        case 'FETCH_PRODUCTS_PROCESS':
            return {
                ...state,
                products: action.payload,
                pagination: {
                    ...state.pagination,
                    pageNumber: action.pageNumber,
                    pageSize: action.pageSize,
                    totalPages: action.totalPages,
                    totalElements: action.totalElements,
                    lastPage: action.lastPage
                }
            }
        case "FETCH_CATEGORIES_PROCESS":
            return {
                ...state,
                categories: action.payload
            };

        default:
            return state;
    }

}