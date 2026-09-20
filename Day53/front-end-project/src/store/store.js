import { configureStore } from "@reduxjs/toolkit";
import { productReducer } from "./reducers/ProductReducer";
import { errorReducer } from "./reducers/ErrorReducer";
import { cartReducer } from "./reducers/CartReducer";
import { authReducer } from "./reducers/AuthReducer";
import { PaymentMethodReducer } from "./reducers/PaymentMethodReducer";
import { adminReducer } from "./reducers/AdminReducer";
import { orderReducer } from "./reducers/OrderReducer";


const storedCart = localStorage.getItem("cartItems")
    ? JSON.parse(localStorage.getItem("cartItems"))
    : [];

const cartItems = Array.isArray(storedCart)
    ? storedCart
    : Array.isArray(storedCart?.products)
        ? storedCart.products
        : [];

const userAuth = localStorage.getItem("auth")
    ? JSON.parse(localStorage.getItem("auth")) //JSON.parse() is used to convert the string to an object 
    // while JSON.stringify() is used to convert the object to a string
    : null;


const initialState = {
    products: {
        products: null,
        categories: [],
        pagination: {}
    },

    errors: {
        isLoading: false,
        errorMessage: null
    },

    carts: {
        cart: cartItems,
        cartTotal: cartItems.length,
        cartId: null
    },

    auth: {
        user: userAuth,
        address: [],
        selectedUserAddress: null
    },

    payments: {
        paymentMethod: null
    },

    admin: {
        analyticsData: {
            totalProducts: 0,
            totalRevenue: 0,
            totalOrders: 0
        }
    },

    orders: {
        adminOrders: null,
        pagination: {
            pageNumber: 0,
            pageSize: 10,
            totalElement: 1,
            totalPages: 1,
            lastPage: true
        }
    }
}
export const store = configureStore({
    reducer: {
        products: productReducer,
        errors: errorReducer,
        carts: cartReducer,
        auth: authReducer,
        payments: PaymentMethodReducer,
        admin: adminReducer,
        orders: orderReducer
    },
    preloadedState: initialState,
})

export default store;