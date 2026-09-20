package com.example.payment;

import org.springframework.stereotype.Component;

@Component("paypalService")
public class PaypalPayment implements PaymentService{


    @Override
    public void processPayment(double amount) {
        System.out.println("Processing Paypal payment: $" + amount);
    }
}
