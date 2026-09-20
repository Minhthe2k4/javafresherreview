import { FormControl, FormControlLabel, FormLabel, Radio, RadioGroup } from '@mui/material'
import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { createUserCart, selectPaymentMethod } from '../../store/actions';

const PaymentMethod = () => {

    const { paymentMethod } = useSelector((state) => state.payments);

    const { cart } = useSelector((state) => state.carts);

    const dispatch = useDispatch();

    const paymentMethodHandler = (event) => {
        dispatch(selectPaymentMethod(event.target.value));
    };

    useEffect(() => {
        if (cart.length > 0) {
            const sendCartItems = cart.map((item) => ({
                productId: item.id,
                quantity: item.quantity
            }));

            dispatch(createUserCart(sendCartItems));
        }
    }, [dispatch]);


  return (
    <div className="max-w-md mx-auto p-5 bg-white shadow-md rounded-lg mt-16 border">
        <h1 className='text-2xl font-semibold mb-4 text-center'>Select Payment Method</h1>
        <FormControl>
            <RadioGroup
                aria-labelled="payment-method"
                name="controlled-radio-buttons-group"
                value={paymentMethod}
                onChange={paymentMethodHandler}
            >
                <FormControlLabel value="Stripe" control={<Radio color="primary" />} label="Pay with Stripe" className="text-gray-700" />
                <FormControlLabel value="PayPal" control={<Radio color="primary" />} label="Pay with PayPal" />
            </RadioGroup>
        </FormControl>

    </div>
  )
}

export default PaymentMethod