const initialState = {
    analyticsData: {
        totalProducts: 0,
        totalRevenue: 0,
        totalOrders: 0
    }
}

export const adminReducer = (state = initialState, action) => {
    switch (action.type) {
        case "FETCH_ANALYTICS_DATA_SUCCESS":
            return {
                ...state,
                analyticsData: {
                    totalProducts: action.payload.productCount,
                    totalRevenue: action.payload.totalRevenue,
                    totalOrders: action.payload.totalOrder
                }
            };

        default:
            return state;
    }
}