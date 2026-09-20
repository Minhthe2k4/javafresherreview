const initialState = {
    user: null,
    address: [],
    selectedUserAddress: null
}
export const authReducer = (state=initialState, action) => {
    switch(action.type) {
        case "LOGIN_USER": {
            const loginUser = action.payload;
            return {
                ...state,
                user: loginUser
            }
        }

        case "LOGOUT_USER":
            return {
                ...state,
                user: null
            }

        case "FETCH_USER_ADDRESSES":
            return {
                ...state,
                address: action.payload
            }

        case "SELECT_USER_ADDRESS":
            return {
                ...state,
                selectedUserAddress: action.payload
            }

        case "DISABLE_ADDRESS_SELECTION":
            return {
                ...state,
                selectedUserAddress: null
            }

        case "DELETE_USER_ADDRESS":
            const updatedAddresses = state.address.filter(
                address => String(address.addressId) !== String(action.payload)
            );

            return {
                ...state,
                address: updatedAddresses,
                selectedUserAddress: null
            }

        default:
            return state;
    }
}