import { Button, Step, StepLabel, Stepper } from '@mui/material'
import React, { useEffect, useState } from 'react'
import AddressInfo from './AddressInfo';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUserAddresses } from '../../store/actions';
import Loader from '../shared/Loader';
import ErrorPage from '../shared/ErrorPage';
import PaymentMethod from './PaymentMethod';
import OrderSummary from './OrderSummary';
import StripePayment from './StripePayment';
import PaypalPayment from './PaypalPayment';

const Checkout = () => {

    const [activeStep, setActiveStep] = useState(0);

    const dispatch = useDispatch();

    const { errorMessage } = useSelector((state) => state.errors);

    const { address, selectedUserAddress } = useSelector((state) => state.auth);

    const { paymentMethod } = useSelector((state) => state.payments);

    const { cart, totalPrice } = useSelector((state) => state.carts);

    const steps = [
        "Address",
        "Payment",
        "Order Summary",
        "Payment"
    ]


    const handleBack = () => {
        setActiveStep((prevActiveStep) => prevActiveStep - 1);
    }

    const handleNext = () => {
        setActiveStep((prevActiveStep) => prevActiveStep + 1);
    }

    useEffect(() => {
        dispatch(fetchUserAddresses());
    }, [dispatch]);


  return (
    <div className="py-14 min-h-[calc(100vh-100px)]">
        <Stepper activeStep={activeStep} alternativeLabel>
            {
                steps.map((label, index) => {
                    return (
                        <Step key={index} completed={activeStep > index}>
                            <StepLabel>{label}</StepLabel>
                        </Step>
                    );
                })
            }
        </Stepper>

        
        <div className="mt-5">
            {activeStep === 0 && <AddressInfo addresses={address} />}
            {activeStep === 1 && <PaymentMethod />}
            {activeStep === 2 && <OrderSummary totalPrice={totalPrice} cart={cart} address={selectedUserAddress} paymentMethod={paymentMethod} />}
            {activeStep === 3 && (
                paymentMethod === "Stripe" ? (
                    <StripePayment />
                ) : paymentMethod === "PayPal" ? (
                    <PaypalPayment />
                ) : null
            )}
        </div>
          

        <div
            className="flex justify-between items-center px-4 fixed z-50 h-24 bottom-0 bg-white left-0 w-full py-4 border-slate-200"
            style={{ boxShadow: "0 -2px 4px rgba(0, 0, 0, 0.1)" }}
        >
            <Button variant="outlined" color="primary" disabled={activeStep === 0} onClick={() => handleBack()} >
                Back
            </Button>
            
            {activeStep !== steps.length - 1 && (
                <Button 
                    disabled={errorMessage || (activeStep == 0 ? !selectedUserAddress : activeStep == 1 ? !paymentMethod : false)}
                    variant="contained" color="primary" onClick={() => handleNext()}
                    style={{ backgroundColor: errorMessage || (activeStep == 0 ? !selectedUserAddress : activeStep == 1 ? !paymentMethod : false) ? "lightgray" : "#1976d2" }}>
                    Proceed
                </Button>
            )}
        </div>
        </div>
  )
}

export default Checkout