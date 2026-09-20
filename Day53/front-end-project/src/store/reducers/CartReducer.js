const initialState = {
    cart: [],
    cartTotal: 0,
    cartId: null
}

export const cartReducer = (state = initialState, action) => {
    switch(action.type) {
        case 'ADD_TO_CART':
            const productToAdd = action.payload;
            const currentCart = Array.isArray(state.cart) ? state.cart : [];

            const existingProduct = currentCart.find((product) => product.id === productToAdd.id);

            if(existingProduct) {
                // update the quantity of the existing product
                const updatedCart = currentCart.map((item) => {
                    if(item.id === productToAdd.id) {
                        return { ...item, quantity: item.quantity + productToAdd.quantity };
                    } else {
                        return item;
                    }
                })

                return {
                    ...state,
                    cart: updatedCart
                }
            } else {
                const newCart = [...currentCart, productToAdd];
                return {
                    ...state,
                    cart: newCart,
                    cartTotal: newCart.length
                }
            }
        case 'INCREASE_CART_QUANTITY':
            const incCart = state.cart.map((item) =>
                item.id === action.payload.id ? { ...item, quantity: item.quantity + 1 } : item
            );
            return { ...state, cart: incCart };
        case 'DECREASE_CART_QUANTITY':
            const decCart = state.cart.map((item) =>
                item.id === action.payload.id ? { ...item, quantity: item.quantity - 1 } : item
            );
            return { ...state, cart: decCart };
        case 'REMOVE_FROM_CART':
            const filteredCart = state.cart.filter((item) => item.id !== action.payload.id);
            return { ...state, cart: filteredCart, cartTotal: filteredCart.length };
        case 'GET_USER_CART':
            const products = Array.isArray(action.payload?.products)
                ? action.payload.products
                : [];

            return {
                ...state,
                cart: products,
                cartTotal: products.length,
                totalPrice: action.payload?.totalPrice || 0,
                cartId: action.cartId
            }

        default:
            return state;
    }
}