package com.ecommerce.sb_ecommerce.service;


import com.ecommerce.sb_ecommerce.payload.OrderDTO;
import com.ecommerce.sb_ecommerce.payload.OrderResponse;
import jakarta.transaction.Transactional;

public interface OrderService {

    @Transactional
    OrderDTO placeOrder(String emailId, Long addressId, String paymentMethod, String pgName, String pgPaymentId, String pgStatus, String pgResponseMessage);

    OrderResponse getAllOrders(Integer pageNumber, Integer pageSize, String sortBy, String sortOrder);
}
