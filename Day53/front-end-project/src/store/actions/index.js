import api from "../../api/api";


export const isLoading = (loading = true) => {
    return {
        type: "IS_LOADING",
        payload: loading
    }
}

export const isError = (error) => {
    return {
        type: "IS_ERROR",
        payload: error?.response?.data?.message || "Something went wrong"
    }
}

export const fetchProductProcess = (product) => {
    return {
        type: "FETCH_PRODUCTS_PROCESS",
        payload: product.content,
        pageNumber: product.pageNumber,
        pageSize: product.pageSize,
        totalPages: product.totalPages,
        totalElements: product.totalElements,
        lastPage: product.lastPage
    }
}

export const fetchCategoriesProcess = (categories) => {
    return {
        type: "FETCH_CATEGORIES_PROCESS",
        payload: categories.content
    }
}

export const fetchProducts = (queryString) => async (dispatch) => {
    try {
        dispatch(isLoading());

        const { data } = await api.get(`/public/products?${queryString}`);

        dispatch(fetchProductProcess(data));

        dispatch(isLoading(false));
    } catch (error) {
        dispatch(isError(error));
    }
}


export const fetchCategories = () => async (dispatch) => {
    try {

        dispatch(isLoading());

        const { data } = await api.get("/public/categories");

        dispatch(fetchCategoriesProcess(data));

        dispatch(isLoading(false));

    } catch (error) {
        dispatch(isError(error));
    }
}


//getState is a function that returns the current state of the store
export const addToCart = (data, quantity = 1, toast) => (dispatch, getState) => {
    //Find the product in the cart
    const { products } = getState().products;//get list of products from state
    const getProduct = products.find((product) => product.id === data.id);//find product by id

    if (!getProduct) {
        dispatch(isError({ response: { data: { message: "Product not found" } } }));
        return;
    }

    //Check for stocks
    const isQuantityAvailable = getProduct.quantity >= quantity;
    //If in stock -> add
    if (isQuantityAvailable) {
        dispatch({
            type: "ADD_TO_CART",
            //spread operator: copies all the properties of getProduct and adds quantity
            payload: {
                ...getProduct,
                quantity
            }
        })
        toast.success(`${data?.productName} added to cart`);
        localStorage.setItem("cartItems", JSON.stringify(getState().carts.cart));


    }
    //If not -> error
    else {
        dispatch(isError({ response: { data: { message: "Product is out of stock" } } }));
        toast.error("Product is out of stock");
    }
}

export const increaseCartQuantity = (item, toast) => (dispatch, getState) => {
    const { products } = getState().products;

    const getProduct = products.find((product) => product.id === item.id);

    // Bổ sung check an toàn nếu chưa load được product từ API
    if (!getProduct) {
        toast.error("Vui lòng đợi tải dữ liệu sản phẩm!");
        return;
    }

    if(getProduct.quantity <= item.quantity) {
        dispatch(isError({ response: { data: { message: "Quantity reached the quantity limit" } } }));
        toast.error("Quantity reached to limit");
        return;
    }

    dispatch({ type: "INCREASE_CART_QUANTITY", payload: item });
    localStorage.setItem("cartItems", JSON.stringify(getState().carts.cart));
}


export const decreaseCartQuantity = (item) => (dispatch, getState) => {
    if (item.quantity > 1) {
        dispatch({ type: "DECREASE_CART_QUANTITY", payload: item });
        localStorage.setItem("cartItems", JSON.stringify(getState().carts.cart));
    }
}


export const removeFromCart = (item, toast) => (dispatch, getState) => {

    dispatch(
        { 
            type: "REMOVE_FROM_CART", 
            payload: item 
        }
    );
    toast.success(`${item?.productName} removed from cart`);
    localStorage.setItem("cartItems", JSON.stringify(getState().carts.cart));
}


export const authenticateSignInUser = (sendData, toast, reset, navigate, setLoader) => async (dispatch) => {
    try {
        setLoader(true);

        const { data } = await api.post("/auth/signin", sendData);

        dispatch({
            type: "LOGIN_USER",
            payload: data
        })

        localStorage.setItem("auth", JSON.stringify(data));
        setLoader(false);
        reset();
        toast.success("Login successful");
        navigate("/");

    } catch (error) {
        setLoader(false);
        toast.error(error?.response?.data?.message || "Internal Server Error");
    } finally {
        setLoader(false);
    }
}

export const authenticateSignUpUser = (sendData, toast, reset, navigate, setLoader) => async () => {
    try {
        setLoader(true);

        const { data } = await api.post("/auth/signup", sendData);

        setLoader(false);
        reset();
        toast.success( data?.message || "Registration successful");
        navigate("/login");

    } catch (error) {
        setLoader(false);
        toast.error(error?.response?.data?.message || "Internal Server Error");
    } finally {
        setLoader(false);
    }
}

export const logoutUser = (navigate, toast) => (dispatch) => {
    dispatch({
        type: "LOGOUT_USER"
    })

    localStorage.removeItem("auth");
    toast.success("Logout successful");
    navigate("/");
}

export const addUpdateUserAddress = (sendData, toast, addressId, setOpenAddressModal) => async (dispatch, getState) => {

        try {
            dispatch(isLoading());

            if (addressId) {
                const { data } = await api.put(`/addresses/${addressId}`, sendData);
                toast.success(data?.message || "Address updated successfully");
                
                
            } else {
                const { data } = await api.post("/addresses", sendData);
                toast.success(data?.message || "Address added successfully");
                
            }

            await dispatch(fetchUserAddresses());

        } catch (error) {
            toast.error(error?.response?.data?.message || "Internal Server Error");
            dispatch(isError(error));
        } finally {
            dispatch(isLoading(false));
            setOpenAddressModal(false);
        }
    }


export const fetchUserAddresses = () => async (dispatch, getState) => {
    try {
        dispatch(isLoading())

        const { data } = await api.get("/addresses");

        dispatch({
            type: "FETCH_USER_ADDRESSES",
            payload: data
        })

        dispatch(isLoading(false));
    } catch (error) {
        dispatch(isError(error));
    }
}

export const selectUserAddress = (address) => (dispatch) => {
    dispatch({
        type: "SELECT_USER_ADDRESS",
        payload: address
    })
}

export const deleteUserAddress = (addressId, toast) => async (dispatch) => {
    try {
       
        const { data } = await api.delete(`/addresses/${addressId}`);

        toast.success(data?.message || "Address deleted successfully");

        await dispatch(fetchUserAddresses());

        dispatch({
            type: "DELETE_USER_ADDRESS",
            payload: addressId
        })

    } catch (error) {
        toast.error(error?.response?.data?.message || "Internal Server Error");
        dispatch(isError(error))
    }
}

export const disableAddressSelection = () => (dispatch) => {
    dispatch({
        type: "DISABLE_ADDRESS_SELECTION"
    })
}

export const selectPaymentMethod = (method) => (dispatch) => {
    dispatch({
        type: "SET_PAYMENT_METHOD",
        payload: method
    })
}


export const createUserCart = (sendCartItems) => async (dispatch, getState) => {
    try {
        dispatch(isLoading())

        await api.post("/carts/create", sendCartItems);

        await dispatch(getUserCart());
        dispatch(isLoading(false));

    } catch (error) {
        dispatch(isError(error));
    }
}


export const getUserCart = () => async (dispatch, getState) => {
    try {
        dispatch(isLoading())

        const { data } = await api.get("/carts/users/cart");

        dispatch({
            type: "GET_USER_CART",
            payload: data,
            totalPrice: data.totalPrice,
            cartId: data.cartId
        })

        localStorage.setItem("cartItems", JSON.stringify(getState().carts.cart));
        dispatch(isLoading(false));

    } catch (error) {
        dispatch(isError(error));
    }
}


export const fetchAnalyticsData = () => async (dispatch) => {
    try {
        dispatch(isLoading())

        const { data } = await api.get("/admin/app/analytics");

        dispatch({
            type: "FETCH_ANALYTICS_DATA_SUCCESS",
            payload: data
        })
        dispatch(isLoading(false));

    } catch (error) {
        dispatch(isError(error));
    }
}




export const fetchAdminOrders = (queryString) => async (dispatch) => {
    try {
        
        
        const { data } = await api.get(`/admin/orders?${queryString}`);

        dispatch({
            type: "FETCH_ADMIN_ORDERS_SUCCESS",
            payload: data
        });

        

    } catch (error) {
        dispatch(isError(error));
    }
}