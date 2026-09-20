import React from 'react'

const OrderSummary = ({ totalPrice, cart, address, paymentMethod }) => {
  return (
    <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
            <div className="space-y-4 lg:col-span-7">
                    <div className="p-4 border rounded-lg shadow-sm">
                        <h2 className="text-lg font-semibold mb-4">Billing Address</h2>
                        <p>
                            <strong>Building Name: </strong>
                            {address?.buildingName}
                        </p>
                        <p>
                            <strong>Street: </strong>
                            {address?.street}
                        </p>
                        <p>
                            <strong>City: </strong>
                            {address?.city}
                        </p>
                        <p>
                            <strong>State: </strong>
                            {address?.state}
                        </p>
                        <p>
                            <strong>Country: </strong>
                            {address?.country}
                        </p>
                        <p>
                            <strong>Pin Code: </strong>
                            {address?.pinCode}
                        </p>
                    </div>
                    <div className="p-4 border rounded-lg shadow-sm">
                        <h2 className="text-2xl font-semibold mb-2">Payment Method</h2>
                        <p>
                            <strong>Method: </strong>
                            {paymentMethod}
                        </p>
                    </div>
                </div>
            <div className="lg:col-span-5 lg:sticky lg:top-24">
                <div className="p-4 border rounded-lg shadow-sm">
                    <h2 className="text-2xl font-semibold mb-2">Order Summary</h2>
                    <div className="space-y-2">
                        {cart.map((item) => (
                            <div key={item.id} className="flex justify-between gap-4">
                                <div className="flex items-center gap-2">
                                    <img src={item.image || "https://placehold.co/100x100"} alt={item.productName} className="w-16 h-16 object-cover rounded" />
                                    <span>{item.productName}</span>
                                </div>
                                <span>${item.specialPrice} x {item.quantity}</span>
                            </div>
                        ))}
                    </div>
                    <div className="mt-4 border-t pt-3 text-right font-semibold">
                        Total: ${totalPrice}
                    </div>
                </div>
            </div>
        </div>

    </div>
  )
}

export default OrderSummary