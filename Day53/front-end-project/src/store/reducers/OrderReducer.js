const initialState = {
    adminOrders: null,
    pagination: {
        pageNumber: 0,
        pageSize: 10,
        totalElement: 1,
        totalPages: 1,
        lastPage: true
    },
}


export const orderReducer = (state = initialState, action) => {
    switch (action.type) {
        case "FETCH_ADMIN_ORDERS_SUCCESS":
            return {
                ...state,
                adminOrders: action.payload.content,
                pagination: {
                    pageNumber: action.payload?.pageNumber,
                    pageSize: action.payload?.pageSize,
                    totalElement: action.payload?.totalElement,
                    totalPages: action.payload?.totalPages,
                    lastPage: action.payload?.lastPage
                }
            };
        default:
            return state;
    }
}