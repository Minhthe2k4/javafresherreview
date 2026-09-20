import { Alert, AlertTitle } from '@mui/material'
import React from 'react'

const PaypalPayment = () => {
  return (
    <div className="max-w-md mx-auto p-5 bg-white shadow-md rounded-lg mt-16 border">
        <Alert severity="warning" variant="filled" style={{ maxWidth: '600px', margin: '0 auto', marginTop: '20px' }}>
            <AlertTitle>PayPal Payment Unavailable</AlertTitle>
            TPayPal payment is currently unavailable. Please select a different payment method or try again later.
        </Alert>
       
    </div>
  )
}

export default PaypalPayment